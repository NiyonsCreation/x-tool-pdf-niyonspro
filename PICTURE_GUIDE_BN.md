# ছবি-ভিত্তিক সেটআপ গাইড (Illustrative)

**নোট:** নিচের ধাপগুলো illustrative guide, কোনো বাস্তব dashboard screenshot নয়।

## ১. GitHub Repository
```text
┌──────────────────────────────────────────────┐
│ GitHub                                       │
│  [ + ] New repository                        │
│                                              │
│ Repository name: x-tool-pdf-niyonspro        │
│ Visibility: Public / Private                 │
│                 [Create repository]          │
└──────────────────────────────────────────────┘
```
প্রথমে GitHub-এ নতুন repository তৈরি করুন। এরপর README-এর Git commands চালান।

## ২. Supabase SQL Editor
```text
┌──────────────────────────────────────────────┐
│ Supabase Project                              │
│  Database   Authentication   SQL Editor      │
│                                              │
│  [ New query ]                                │
│  ┌────────────────────────────────────────┐  │
│  │ Paste 001_initial.sql                  │  │
│  └────────────────────────────────────────┘  │
│                              [ Run ]         │
└──────────────────────────────────────────────┘
```
`supabase/migrations/001_initial.sql` ফাইলের SQL সম্পূর্ণ কপি করে SQL Editor-এ Run করুন।

## ৩. Authentication Provider
```text
┌──────────────────────────────────────────────┐
│ Authentication → Providers                   │
│ Email     [ Enabled ]                         │
│ Google    [ Configure ]                       │
│ Callback URL: https://YOUR_PROJECT...         │
└──────────────────────────────────────────────┘
```
Google Cloud OAuth client তৈরি করে Supabase-এর Google provider configuration-এ credentials দিন। Redirect URL অবশ্যই Supabase-এ প্রদর্শিত callback URL-এর সঙ্গে মিলতে হবে।

## ৪. Vercel Import
```text
┌──────────────────────────────────────────────┐
│ Vercel                                       │
│ Add New → Project                             │
│ Import Git Repository                         │
│ Framework: Vite                               │
│ Build: npm run build                          │
│ Output: dist                                  │
│ [ Deploy ]                                    │
└──────────────────────────────────────────────┘
```
Deploy-এর আগে Environment Variables-এ Supabase URL এবং anon key যোগ করুন। Deploy শেষে live URL খুলে tool routes পরীক্ষা করুন।
