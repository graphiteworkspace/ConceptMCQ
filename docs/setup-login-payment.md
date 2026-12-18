# প্রশ্নব্যাংক, Google login আর bKash payment চালু করার ধাপ

কোডে সব তৈরি আছে, কিন্তু **এখন বন্ধ**। `js/config.js` এর `FEATURES` দুটো `false` থাকা পর্যন্ত app আগের মতোই চলে, Supabase এ কিছু পাঠায় না। নিচের ধাপগুলো ক্রমে সেরে শেষে সুইচ চালু করবেন।

## ১. ডেটাবেসের টেবিল বানান
1. Supabase → **SQL Editor** → New query
2. `migrations/20261216_question_bank_accounts_payments.sql` ফাইলের সবটুকু কপি করে পেস্ট করে **Run**
3. আবার চালালেও ক্ষতি নেই

## ২. প্রশ্ন তুলুন (আপনার সম্মতির পর)
আগের ডেটাবেসের প্রশ্ন `qus-data/ready/` ফোল্ডারে তৈরি আছে (৯টা CSV, মোট ৮৬,৮৬৮টা প্রশ্ন)।
1. Supabase → **Table Editor** → `qbank_questions` → **Insert → Import data from CSV**
2. প্রতিটা `questions-part-NN.csv` একে একে তুলুন
3. ফাইল আবার বানাতে চাইলে (যেমন ফ্রি প্রশ্নের সংখ্যা বদলাতে): `tools/prepare_questions.py` এর `FREE_PER_SUBJECT` বদলে `python -X utf8 tools/prepare_questions.py`

## ৩. Google login
1. https://console.cloud.google.com → নতুন project
2. **APIs & Services → OAuth consent screen** → External → app এর নাম ও আপনার email দিন
3. **Credentials → Create credentials → OAuth client ID** → Web application
4. **Authorized redirect URIs** এ দিন: `https://uclhwvgwofdgnljkcxwz.supabase.co/auth/v1/callback`
5. যে Client ID আর Client secret পাবেন, Supabase → **Authentication → Providers → Google** এ বসিয়ে Enable
6. Supabase → **Authentication → URL Configuration**:
   - Site URL: `https://conceptmcq.onrender.com`
   - Redirect URLs: `https://conceptmcq.onrender.com/**` আর পরীক্ষার জন্য `http://localhost:3000/**`

## ৪. নিজেকে admin বানান
1. app এ একবার Google দিয়ে login করুন
2. SQL Editor এ চালান (email নিজেরটা দিন):
   ```sql
   insert into public.admins (user_id) select id from auth.users where email = 'আপনার@gmail.com';
   ```
3. Profile এ **Payment requests** সারিটি দেখা যাবে

## ৫. bKash নম্বর আর প্যাকেজ
- Table Editor → `app_settings` → `bkash_number` এর value তে আপনার নম্বর (01XXXXXXXXX)
- Table Editor → `plans` → নাম, দাম (`price_bdt`), দিন (`duration_days`) ঠিক করে `active` টিক দিন। আগে থেকে বসানো ৯৯ ও ৪৪৯ টাকা শুধু নমুনা।

## ৬. চালু করুন
`js/config.js` এ:
```js
const FEATURES = { questionBank: true, accounts: true, ... };
```
তারপর commit করে push করলে live হবে। প্রশ্ন না তুলে `questionBank` চালু করলেও app ঠিক চলবে, শুধু নতুন কিছু দেখাবে না।

## ৭. চালু করার পর পরীক্ষা
- [ ] নতুন browser এ ঢুকলে ইউনিট আর ভার্সিটির দুই ধাপ আসছে
- [ ] Google login হচ্ছে, ফিরে এসে profile এ email দেখাচ্ছে
- [ ] Free account এ লক করা প্রশ্ন আসছে না, "আরও N টি প্রশ্ন Premium এ" দেখাচ্ছে
- [ ] নিজের অন্য account দিয়ে ছোট একটা পেমেন্ট করে দেখুন: Transaction ID জমা → admin এ অনুমোদন → Premium চালু
- [ ] একই Transaction ID দ্বিতীয়বার দিলে আটকাচ্ছে

## জেনে রাখুন
- Premium প্রশ্ন ডেটাবেসেই লক, শুধু পর্দায় লুকানো না।
- Free plan এ Supabase প্রজেক্ট ১ সপ্তাহ কেউ না ঢুকলে বন্ধ (pause) হয়ে যায়।
- Free plan এ backup নেই। `qus-data/` আর CSV ফাইল নিজের কাছে রাখুন।
- সংখ্যায় বেশি প্রশ্ন একসাথে না নামিয়ে বিষয়প্রতি ৪০টা করে আনা হয়, তাই data কম খরচ হয়।
