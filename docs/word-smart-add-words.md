# Word Smart Stories: নতুন শব্দ আর গল্প যোগ করা

## app কী করে
- ডেটা: `js/wordsmart-data.js`। এখন ১০০ শব্দ (Word Smart 1, শব্দ ১০১-২০০) আর ১২টা গল্প (১০টা মূল, ২টা Revision)।
- **প্রশ্ন আলাদা করে লিখতে হয় না।** app প্রতিটা শব্দ থেকে নিজে ৫ ধরনের প্রশ্ন বানায়: Meaning, Word, Synonym, Context, Type It। তাই শুধু শব্দ আর গল্প লিখলেই চলে।
- অগ্রগতি student এর ফোনে জমা থাকে (`conceptmcq_ws`)। Supabase বা login লাগে না।

## নতুন শব্দ যোগ করার নিয়ম
`WS_WORD_LINES` এ প্রতি শব্দের এক লাইন, ৭টা ঘর `|` দিয়ে আলাদা:

```
Headword|pos|বাংলা অর্থ|English meaning|synonym1,synonym2,synonym3|Example with *form* marked.|উদাহরণের বাংলা
```
- `pos`: n, v, adj, adv
- synonym কমা দিয়ে, ৩টা, সব ইংরেজি ছোট হাতের অক্ষরে
- উদাহরণ বাক্যে শব্দটা `*...*` তারকার ভেতরে (বাক্যে যে রূপে আছে সেই রূপে, যেমন `*avowed*`)
- ৫০টা শব্দ পরপর এক Set হিসেবে গোনা হয়, তাই ক্রম বজায় রাখুন

## গল্পের নিয়ম
`WS_STORIES` এ একটা এন্ট্রি, ১০টা শব্দ। গল্পের ভেতরে শব্দ `{headword}` বা রূপ আলাদা হলে `{headword|form}` লিখে চিহ্নিত করতে হয়, যেমন `{avow|avowed}`।

- ৮০-১২০ শব্দ, বাংলাদেশের পরিবেশ, শেষে একটা মোড়
- ১০টা শব্দের প্রতিটা অন্তত একবার, সঠিক অর্থে
- ধরন ঘুরিয়ে ঘুরিয়ে: Romance, Ghost, Emotional, Comedy, Campus, Mystery, Family, Crime, Sports, Thriller, Hope (নতুন ধরন লাগলে `js/wordsmart.js` এর `WS_GENRE_COLORS` এ রং যোগ করুন)
- ধর্ম বা রাজনীতির আঘাত, রক্তাক্ত বর্ণনা, সত্যিকারের মানুষের নাম নয়
- `bn` এ বাংলা অনুবাদ
- `kind: "core"` মূল গল্প। `kind: "review"` Revision গল্প, সেখানে আগের কঠিন ১০ শব্দ আবার ব্যবহার হয়
- গল্পের ক্রম `WS_ORDER` এ

## যাচাই
যোগ করার পর চালান:
```powershell
node tools/check_wordsmart.js
```
এটা দেখে: প্রতি লাইনে ৭টা ঘর আছে কি না, উদাহরণে `*...*` আছে কি না, প্রতি গল্পে ঠিক ১০ শব্দ আর সব শব্দ চিহ্নিত আছে কি না, প্রতি শব্দ ঠিক একটা মূল গল্পে আছে কি না।

## Gemini বা Claude কে দিয়ে লেখানোর prompt
> You are an English vocabulary teacher for Bangladeshi job-exam candidates. I will give you 10 words with Bangla meanings. Produce:
> 1. Ten lines in this exact format, separated by `|`: `Headword|pos|Bangla meaning|English meaning in under 8 words|three synonyms, comma separated, lowercase|one fresh example sentence of 8-12 words with the word form wrapped in *asterisks*|Bangla translation of the sentence`
> 2. One story of 80-120 words in the genre I name, set in Bangladesh, using all 10 words correctly, each wrapped like `{word}` or `{word|form}` when inflected, ending with a twist or an emotional last line. No religion, politics, graphic violence or real people.
> 3. The Bangla translation of the story.
> Do not copy any sentence or definition from a published book. If unsure of a synonym or meaning, leave it out instead of guessing.
> Genre: ___  Words: ___

Gemini ভুল করতে পারে, তাই লেখা পাওয়ার পর `check_wordsmart.js` চালিয়ে এবং গল্পটা নিজে পড়ে নিন।

## পরে যোগ করার মতো (এখনো নেই)
- Asked in ট্যাগ (কোন পরীক্ষায় এসেছিল), Share Card, সিরিজের চরিত্র
- নিজের বাক্য লিখে জমা রাখা (My Sentences), Upgrade It, Collocations
- ডেটা Supabase এ সরানো, যাতে একাধিক ডিভাইসে অগ্রগতি মেলে
