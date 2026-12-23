"""Turn Concept Scraper CSV exports into one question bank: every question once, with all its tags.

Run from the project folder:
    python -X utf8 tools/import_satt.py                  (takes every questions-*.csv in Downloads/concept-scraper)
    python -X utf8 tools/import_satt.py file1.csv ...    (takes only these)

Writes
    qus-data/satt/store.json         everything collected so far (keep this file)
    qus-data/satt/tables/*.csv       the database tables, see migrations/20261217_question_tags.sql
    qus-data/satt/report.txt         what came in and what was skipped
    data/qbank/                      what the app shows under /qbank
Nothing is uploaded from here. A question that comes again is not doubled: new tags are added to it.
"""
import csv, glob, hashlib, json, os, re, shutil, sys
from collections import Counter

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
APP = os.path.join(ROOT, "data", "qbank")
SIDE = os.path.join(ROOT, "qus-data", "satt")
DOWNLOADS = os.path.join(os.path.expanduser("~"), "Downloads")

SUBJECTS = [  # word found in SATT's subject name -> the app's subject code
    ("পদার্থ", "physics"), ("রসায়ন", "chemistry"), ("গণিত", "math"), ("জীব", "biology"), ("উদ্ভিদ", "biology"), ("প্রাণি", "biology"),
    ("বাংলাদেশ", "gk_bangladesh"), ("আন্তর্জাতিক", "gk_international"),  # before "বাংলা", which the first contains
    ("বাংলা", "bangla"), ("english", "english"), ("সাধারণ জ্ঞান", "gk_bangladesh"), ("সাধারন জ্ঞান", "gk_bangladesh"), ("তথ্য", "ict"),
    ("বুদ্ধিমত্তা", "iq"), ("মানসিক", "iq"), ("নৈতিক", "ethics"), ("মনোবিজ্ঞান", "psychology"),  # before "বিজ্ঞান", which it contains
    ("পরিসংখ্যান", "statistics"), ("হিসাব", "accounting"), ("অর্থনীতি", "economics"), ("ভূগোল", "geography"), ("বিজ্ঞান", "general_science"),
]
MEDICAL = {"MAT", "DAT", "Nursing"}
SHOW_MAT_IN_APP = True  # MAT questions also have their own table (qbank_mat_questions); which sections show is decided in the app
MAT_COLUMNS = ["source_key", "question", "options", "correct_index", "explanation", "explanation_type", "mat_year", "mat_unit",
               "subject_raw", "subject", "source_url", "source_tags", "images", "show_in_app"]
ENGINEERING = {"BUET", "CUET", "KUET", "RUET", "BUTEX"}
QUESTION_COLUMNS = ["source_key", "question", "options", "correct_index", "explanation", "passage", "subject", "sub_subject", "chapter", "topic",
                    "exam_type", "access", "images", "verified", "quality_flag", "source"]

csv.field_size_limit(10 ** 9)


def safe(text):
    """Plain text -> safe HTML; the app shows these fields as HTML. $...$ math is left for KaTeX."""
    text = (text or "").replace("\r\n", "\n").strip()
    return text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace("\n", "<br>")


def read_json(path, fallback):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return fallback


def write_json(path, data):
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        json.dump(data, f, ensure_ascii=False, indent=1)


def write_csv(path, columns, rows):
    with open(path, "w", encoding="utf-8", newline="") as f:  # no byte order mark: the database importer would keep it
        w = csv.DictWriter(f, columns)
        w.writeheader()
        w.writerows(rows)


def union(a, b):
    return list({json.dumps(x, ensure_ascii=False): x for x in [*a, *b]}.values())


def keep_pictures(row):
    """Pictures are copied next to the store, so clearing Downloads later loses nothing."""
    for name in filter(None, (row.get("image_file", "") + " | " + row.get("explanation_image_file", "")).split(" | ")):
        src = os.path.join(DOWNLOADS, name)
        if os.path.exists(src):
            os.makedirs(os.path.join(SIDE, "images"), exist_ok=True)
            shutil.copy(src, os.path.join(SIDE, "images", os.path.basename(name)))


def merge(store, row):
    """Adds one CSV row. Filled fields replace old ones, tags only ever add up."""
    row = dict(row)
    for column, key in (("tags", "tags"), ("topic_chains", "chains")):
        row[key] = json.loads(row.pop(column, "") or "[]")
    keep_pictures(row)
    old = store.get(row["id"])
    if not old:
        store[row["id"]] = row
        return "new"
    before = (len(old.get("tags", [])), len(old.get("chains", [])))
    tags, chains = union(old.get("tags", []), row["tags"]), union(old.get("chains", []), row["chains"])
    if row.get("status") != "failed":
        old.update({k: v for k, v in row.items() if v})
    old["tags"], old["chains"] = tags, chains
    return "tagged" if (len(tags), len(chains)) != before else "same"


def year_of(name):
    found = re.search(r"(?:19|20)\d\d", name or "")
    return int(found[0]) if found else ""


def tags_of(row):
    """Exams, topics and the topics this question belongs to. topics: {key: (name, parent key)}."""
    nobody = ("", "", "")
    exams, topics, organisation = {}, {}, nobody
    for text, path in row.get("tags", []):
        bank = re.fullmatch(r"/(ques|question)-bank/([^/]+)/mcq", path)
        exam = re.fullmatch(r"/([^/]+)/all/mcq-questions", path)
        topic = re.fullmatch(r"/all-mcq/(.+)", path)
        if bank:  # names the organisation of the one exam right after it
            organisation = (text, bank[2], "admission" if bank[1] == "ques" else "job")
            continue
        if exam:
            exams[exam[1]] = {"exam_key": exam[1], "name": text, "organisation": organisation[0], "organisation_key": organisation[1],
                              "category": organisation[2], "year": year_of(text)}
        elif topic:
            topics[topic[1]] = (text, "")
        organisation = nobody
    if not row.get("tags") and row.get("unit"):  # files made before all tags were saved
        key = "unit-" + hashlib.sha1(row["unit"].encode()).hexdigest()[:10]
        exams[key] = {"exam_key": key, "name": row["unit"], "organisation": row.get("university", ""), "organisation_key": "",
                      "category": row.get("category", "admission"), "year": year_of(row.get("year") or row["unit"])}
    linked = set(topics)
    for chain in row.get("chains", []):
        parent = ""
        for name, path in chain:
            key = path.removeprefix("/all-mcq/")
            topics[key] = (name, parent)
            parent = key
        linked.add(parent)
    # a subject page lists itself among the tags; that is the subject, not a topic of this question
    linked = (linked - {"english", "বাংলা"}) or linked
    return exams, topics, linked


class Pictures:
    """Files of one question. The scraper writes [image] where a picture stood and names the file <id>-q2 or <id>-e1."""

    def __init__(self, row, column, letter):
        self.files, self.count, self.missing, self.used, self.seen = {}, 0, False, [], set()
        for name in filter(None, row.get(column, "").split(" | ")):
            found = re.search(r"-" + letter + r"(\d+)\.\w+$", name)
            if found and os.path.exists(os.path.join(SIDE, "images", os.path.basename(name))):
                self.files[int(found[1])] = os.path.basename(name)

    def tag(self, name):
        self.used.append(name)
        return f'<img data-f="{name}" alt="ছবি">'

    def place(self, html):
        def one(_):
            self.count += 1
            if self.count not in self.files:
                self.missing = True
                return "[image]"
            self.seen.add(self.count)
            return self.tag(self.files[self.count])
        return re.sub(r"\[image\]", one, html)

    def rest(self):
        """Pictures that stood beside the text, not inside it."""
        return "".join(self.tag(name) for n, name in sorted(self.files.items()) if n not in self.seen)


def build(row):
    """One stored row -> (question for the app and the database, None) or (None, why not)."""
    options = [row.get("option_" + c, "").strip() for c in "abcd"]
    if row.get("status") == "failed" or not row.get("question") or not all(options):
        return None, "not a 4 or 5 option question"
    if row.get("option_e", "").strip():
        options.append(row["option_e"].strip())
    if row.get("answer") not in tuple("ABCDE"[:len(options)]):
        return None, "no correct answer"
    asked, explained = Pictures(row, "image_file", "q"), Pictures(row, "explanation_image_file", "e")
    question = asked.place(safe(row["question"]))
    options = [asked.place(safe(o)) for o in options]
    explanation = explained.place(safe(row.get("explanation")))
    if asked.missing:
        return None, "a picture was not downloaded"
    if len(set(options)) < len(options):
        return None, "an option is repeated"
    question += asked.rest()
    explanation = explanation.replace("[image]", "") + explained.rest()
    return {"id": "satt:" + row["id"], "q": question, "o": options, "a": "ABCDE".index(row["answer"]), "e": explanation, "p": safe(row.get("passage")),
            "ai": row.get("explanation_type") == "ai", "images": asked.used + explained.used}, None


def subject_code(name):
    low = (name or "").lower()
    return next((code for word, code in SUBJECTS if word in low), "other")


def exam_type(row):
    category = row.get("category", "")
    if not category:  # read from a subject page: the bank links among the tags say which it is
        paths = [path for _, path in row.get("tags", [])]
        category = "job" if any(p.startswith("/question-bank/") for p in paths) else ""
    if category == "job":
        return "job"
    university = row.get("university", "")
    return "medical_admission" if university in MEDICAL else "engineering_admission" if university in ENGINEERING else "university_admission"


def set_id(row):
    key = "|".join((row["university"], row["subject"], row["year"]))
    ascii_part = re.sub(r"[^a-z0-9]+", "-", row["university"].lower()).strip("-") or "set"
    return f"{ascii_part}-{row['year'] or 'x'}-{hashlib.sha1(key.encode()).hexdigest()[:6]}"


def write_tables(store, built):
    folder = os.path.join(SIDE, "tables")
    os.makedirs(folder, exist_ok=True)
    questions, exams, topics, question_exams, question_topics = [], {}, {}, [], []
    for qid, item in built.items():
        row = store[qid]
        questions.append({"source_key": item["id"], "question": item["q"], "options": json.dumps(item["o"], ensure_ascii=False), "correct_index": item["a"],
                          "explanation": item["e"], "passage": item["p"], "subject": row.get("subject_code") or subject_code(row.get("subject")), "sub_subject": "", "chapter": "", "topic": row.get("topic", ""),
                          "exam_type": exam_type(row), "access": "premium", "images": json.dumps(item["images"]), "verified": "false",
                          "quality_flag": "ai_explanation" if item["ai"] else "", "source": "sattacademy"})
        own_exams, own_topics, linked = tags_of(row)
        for key, exam in own_exams.items():  # what one question knows about an exam is never blanked by another
            exams[key] = {**exam, **{k: v for k, v in exams.get(key, {}).items() if v}}
            question_exams.append({"source_key": item["id"], "exam_key": key})
        for key, (name, parent) in own_topics.items():  # a parent learnt from a topic page is never forgotten
            topics[key] = (name, parent or topics.get(key, ("", ""))[1])
        question_topics += [{"source_key": item["id"], "topic_key": key} for key in sorted(linked) if key]

    # an exam that never stood next to its organisation still often carries its short name: "43rd BCS Preli"
    known = {e["organisation"]: e for e in exams.values() if re.fullmatch(r"[A-Za-z.]{2,8}", e["organisation"])}
    for exam in exams.values():
        if not exam["organisation"]:
            for short, like in known.items():
                if re.search(rf"(?<![A-Za-z]){re.escape(short)}(?![A-Za-z])", exam["name"]):
                    exam.update({k: like[k] for k in ("organisation", "organisation_key", "category")})
                    break

    def depth(key, seen=()):
        parent = topics[key][1]
        return 0 if not parent or parent not in topics or key in seen else 1 + depth(parent, (*seen, key))

    mat = [{"source_key": item["id"], "question": item["q"], "options": json.dumps(item["o"], ensure_ascii=False), "correct_index": item["a"],
            "explanation": item["e"], "explanation_type": store[qid].get("explanation_type", ""), "mat_year": store[qid].get("year", ""),
            "mat_unit": store[qid].get("unit", ""), "subject_raw": store[qid].get("subject", ""), "subject": subject_code(store[qid].get("subject")),
            "source_url": store[qid].get("source_url", ""), "source_tags": json.dumps(store[qid].get("tags", []), ensure_ascii=False), "images": json.dumps(item["images"]),
            "show_in_app": str(SHOW_MAT_IN_APP).lower()}
           for qid, item in built.items() if store[qid].get("university") == "MAT"]
    write_csv(os.path.join(folder, "mat_questions.csv"), MAT_COLUMNS, mat)
    write_csv(os.path.join(folder, "questions.csv"), QUESTION_COLUMNS, questions)
    write_csv(os.path.join(folder, "exams.csv"), ["exam_key", "name", "organisation", "organisation_key", "category", "year"], exams.values())
    write_csv(os.path.join(folder, "topics.csv"), ["topic_key", "name", "parent_key"],  # parents first
              [{"topic_key": k, "name": topics[k][0], "parent_key": topics[k][1]} for k in sorted(topics, key=depth)])
    write_csv(os.path.join(folder, "question_exams.csv"), ["source_key", "exam_key"], question_exams)
    write_csv(os.path.join(folder, "question_topics.csv"), ["source_key", "topic_key"], question_topics)
    per_question = Counter(link["source_key"] for link in question_exams)
    return {"questions": len(questions), "exams": len(exams), "question_exams": len(question_exams), "topics": len(topics),
            "mat_questions": len(mat), "question_topics": len(question_topics), "questions seen in more than one exam": sum(n > 1 for n in per_question.values())}


def write_app(store, built):
    """The /qbank pages. Only questions that came from a university or job bank; topic pages get their own screen later."""
    os.makedirs(os.path.join(APP, "images"), exist_ok=True)
    sets = {}
    for qid, item in built.items():
        row = store[qid]
        if not row.get("category", "admission"):
            continue
        if row.get("university") == "MAT" and not SHOW_MAT_IN_APP:
            continue
        for name in item["images"]:
            shutil.copy(os.path.join(SIDE, "images", name), os.path.join(APP, "images", name))
        entry = {k: item[k] for k in ("id", "q", "o", "a", "e", "ai")}
        sets.setdefault(set_id(row), {"job": row.get("category") == "job", "university": row["university"], "unit": row["unit"],
                                      "subject": row["subject"], "year": row["year"], "items": {}})["items"][entry["id"]] = entry

    placed = {qid for s in sets.values() for qid in s["items"]}
    index = {s["id"]: s for s in read_json(os.path.join(APP, "index.json"), {"sets": []})["sets"]
             if SHOW_MAT_IN_APP or s.get("university") != "MAT"}  # earlier MAT pages leave the app while it is hidden
    for path in ([] if SHOW_MAT_IN_APP else glob.glob(os.path.join(APP, "mat-*.json"))):
        os.remove(path)
    for sid in set(index) | set(sets):
        path = os.path.join(APP, sid + ".json")
        items = {i["id"]: i for i in read_json(path, {"items": []})["items"] if i["id"] not in placed}
        items.update(sets.get(sid, {}).get("items", {}))
        if not items:
            index.pop(sid, None)
            if os.path.exists(path):
                os.remove(path)
            continue
        meta = sets.get(sid) or index[sid]
        head = {k: meta.get(k, "") for k in ("job", "university", "unit", "subject", "year")}
        write_json(path, {**head, "items": list(items.values())})
        index[sid] = {"id": sid, **head, "count": len(items)}
    write_json(os.path.join(APP, "index.json"), {"sets": sorted(index.values(), key=lambda s: (s["university"], s["year"], s["subject"]))})


def main(files):
    files = files or sorted(glob.glob(os.path.join(DOWNLOADS, "concept-scraper", "questions-*.csv")), key=os.path.getmtime)
    if not files:
        sys.exit("No CSV found. Export from Concept Scraper first.")
    os.makedirs(SIDE, exist_ok=True)
    store_path = os.path.join(SIDE, "store.json")
    store = read_json(store_path, {})

    came = Counter()
    for path in files:  # oldest first, so the newest export wins
        with open(path, encoding="utf-8-sig", newline="") as f:
            for row in csv.DictReader(f):
                came[merge(store, row)] += 1
    write_json(store_path, store)

    # passages read from the site for questions saved before the scraper took them: {id: text}
    for qid, text in read_json(os.path.join(SIDE, "passages.json"), {}).items():
        if qid in store and not store[qid].get("passage"):
            store[qid]["passage"] = text
    built, skipped = {}, []
    for qid, row in store.items():
        item, why = build(row)
        if item:
            built[qid] = item
        else:
            skipped.append((qid, why))
    # subjects corrected by hand (the source files every general knowledge question under one name)
    for qid, code in read_json(os.path.join(SIDE, "subject_overrides.json"), {}).items():
        if qid in store:
            store[qid]["subject_code"] = code
    # the topic path read from the site for every topic: {topic_key: [[name, path], ...]}
    paths = read_json(os.path.join(SIDE, "topic_paths.json"), {})
    for row in store.values():
        for _, path in row.get("tags", []):
            chain = paths.get(path.removeprefix("/all-mcq/")) if path.startswith("/all-mcq/") else None
            if chain:
                row["chains"] = union(row.get("chains", []), [chain])
    totals = write_tables(store, built)
    write_app(store, built)

    report = [f"files read: {len(files)}", f"new questions: {came['new']}", f"already had, tags added: {came['tagged']}",
              f"already had, nothing new: {came['same']}", "", "in the database tables now:"]
    report += [f"  {name}: {n}" for name, n in totals.items()]
    report += ["", f"skipped: {len(skipped)}"] + [f"  {why}: {n}" for why, n in Counter(w for _, w in skipped).items()]
    report += [f"  id {qid}: {why}" for qid, why in skipped[:200]]
    with open(os.path.join(SIDE, "report.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(report) + "\n")
    print("\n".join(report))


if __name__ == "__main__":
    main(sys.argv[1:])
