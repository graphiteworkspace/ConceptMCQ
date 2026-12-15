"""Turn the downloaded question CSVs (qus-data/by-subject) into import-ready files.

Output: qus-data/ready/questions-part-NN.csv, matching the table public.qbank_questions
(see migrations/20261216_question_bank_accounts_payments.sql). Nothing is uploaded here.

Run:  python -X utf8 tools/prepare_questions.py
"""
import csv, glob, hashlib, json, os, random, re, sys
from collections import Counter, OrderedDict

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
SRC = os.path.join(ROOT, "qus-data", "by-subject")
OUT = os.path.join(ROOT, "qus-data", "ready")
PART_SIZE = 10000
FREE_PER_SUBJECT = 150   # questions per subject that stay free (change and re-run)
SEED = 2026

SUBJECTS = {
    "Physics": ("physics", ""), "Chemistry": ("chemistry", ""), "Mathematics": ("math", ""),
    "Biology_Botany": ("biology", "botany"), "Biology_Zoology": ("biology", "zoology"),
    "Bengali_Grammar": ("bangla", "grammar"), "Bengali_Literature": ("bangla", "literature"),
    "English": ("english", ""), "GK_Bangladesh": ("gk_bangladesh", ""),
    "GK_International": ("gk_international", ""), "ICT": ("ict", ""), "IQ": ("iq", ""),
}
# Order matters: when a question appears twice, the first exam type keeps it
EXAMS = OrderedDict([
    ("University_Admission", "university_admission"), ("Medical_Admission", "medical_admission"),
    ("Engineering_Admission", "engineering_admission"), ("Higher_Secondary", "hsc"), ("Job_Exams", "job"),
])
ADMISSION = {"university_admission", "medical_admission", "engineering_admission"}
COLUMNS = ["source_key", "question", "options", "correct_index", "explanation", "subject", "sub_subject",
           "exam_type", "access", "verified", "quality_flag", "source"]

csv.field_size_limit(10 ** 9)


def clean(text):
    """Plain text -> safe HTML: the app shows these fields as HTML."""
    text = (text or "").replace("‌", "‌").replace("\r\n", "\n").strip()
    text = re.sub(r"[ \t ]+", " ", text)
    text = text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    return text.replace("\n", "<br>")


def norm(text):
    return re.sub(r"[\s‌‍]+", "", re.sub(r"<[^>]+>", "", text)).lower()


def main():
    random.seed(SEED)
    rows, seen, stats = [], {}, Counter()
    for exam_dir, exam in EXAMS.items():
        for path in sorted(glob.glob(os.path.join(SRC, exam_dir, "*.csv"))):
            name = re.sub(r"-\d+\.csv$", "", os.path.basename(path))
            if name not in SUBJECTS:
                stats["unknown subject " + name] += 1
                continue
            subject, sub = SUBJECTS[name]
            for r in csv.DictReader(open(path, encoding="utf-8-sig", newline="")):
                stats["read"] += 1
                note = (r.get("auto_note") or "").strip()
                options = [clean(r["option_" + c]) for c in "ABCD"]
                question = clean(r["question"])
                if not question or not all(options) or r["answer"] not in "ABCD" or not r["answer"]:
                    stats["dropped: empty or no answer"] += 1
                    continue
                if note == "repeated option" or len({norm(o) for o in options}) < 4:
                    stats["dropped: repeated option"] += 1
                    continue
                key = hashlib.sha1((subject + "|" + norm(question) + "|" + "|".join(sorted(norm(o) for o in options))).encode()).hexdigest()
                if key in seen:
                    stats["dropped: duplicate"] += 1
                    continue
                seen[key] = True
                rows.append({
                    "source_key": "hishab:" + r["id"], "question": question,
                    "options": json.dumps(options, ensure_ascii=False), "correct_index": "ABCD".index(r["answer"]),
                    "explanation": "", "subject": subject, "sub_subject": sub, "exam_type": exam,
                    "access": "premium", "verified": "false", "quality_flag": note, "source": "hishab/bangla-mmlu",
                })
    # Free samples: a random handful of every subject's admission questions
    by_subject = {}
    for i, row in enumerate(rows):
        if row["exam_type"] in ADMISSION and not row["quality_flag"]:
            by_subject.setdefault(row["subject"], []).append(i)
    for subject, idx in by_subject.items():
        for i in random.sample(idx, min(FREE_PER_SUBJECT, len(idx))):
            rows[i]["access"] = "free"

    os.makedirs(OUT, exist_ok=True)
    for old in glob.glob(os.path.join(OUT, "questions-part-*.csv")):
        os.remove(old)
    for n in range(0, len(rows), PART_SIZE):
        with open(os.path.join(OUT, "questions-part-%02d.csv" % (n // PART_SIZE + 1)), "w", encoding="utf-8-sig", newline="") as f:
            w = csv.DictWriter(f, COLUMNS)
            w.writeheader()
            w.writerows(rows[n:n + PART_SIZE])

    free = Counter(r["subject"] for r in rows if r["access"] == "free")
    per = Counter((r["exam_type"], r["subject"]) for r in rows)
    with open(os.path.join(OUT, "report.txt"), "w", encoding="utf-8") as f:
        f.write("Ready to import: %d questions\n\n" % len(rows))
        for k, v in stats.items():
            f.write("%s: %d\n" % (k, v))
        f.write("\nFree: %d (up to %d per subject)\n\n" % (sum(free.values()), FREE_PER_SUBJECT))
        for (exam, subject), v in sorted(per.items()):
            f.write("%-24s %-18s %d\n" % (exam, subject, v))
    print(open(os.path.join(OUT, "report.txt"), encoding="utf-8").read())


if __name__ == "__main__":
    sys.exit(main())
