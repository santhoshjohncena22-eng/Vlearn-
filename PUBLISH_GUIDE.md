# 🚀 V Learn Tuition Centre — Publishing Guide

## Files in This Package
```
vlearn-deploy/
├── src/
│   ├── App.jsx         ← Main app (all code)
│   └── index.js        ← Entry point
├── public/
│   ├── index.html      ← HTML shell
│   └── manifest.json   ← PWA config
├── package.json        ← Dependencies
├── capacitor.config.ts ← Mobile app config
├── vercel.json         ← Website deploy config
└── PUBLISH_GUIDE.md    ← This file
```

---

## ✅ STEP 1 — Install on Your Computer

Download & install these FREE tools first:

1. **Node.js** → https://nodejs.org (download LTS version)
2. **VS Code** (code editor) → https://code.visualstudio.com
3. **Git** → https://git-scm.com

---

## 🌐 STEP 2 — Publish Website (FREE — takes 10 minutes)

### Option A: Vercel (Recommended — Easiest)
1. Go to **https://vercel.com** → Sign up free
2. Open terminal / command prompt on your computer
3. Run these commands:
```bash
cd vlearn-deploy
npm install
npm run build
npx vercel --prod
```
4. Follow prompts → your site goes live at:
   **https://vlearn-tuition.vercel.app**

### Option B: Netlify
1. Go to **https://netlify.com** → Sign up free
2. Run `npm run build` in the folder
3. Drag the **build/** folder to Netlify dashboard
4. Your site is live instantly!

### Custom Domain (e.g. vlearntuition.in)
1. Buy domain from **GoDaddy** or **Namecheap** (~₹800/year)
2. In Vercel dashboard → Settings → Domains → Add domain
3. Follow DNS instructions (takes 1-24 hrs to go live)

---

## 📱 STEP 3 — Android App (Google Play Store)

### Build the APK using Capacitor

```bash
# In the vlearn-deploy folder:
npm install
npm run build

# Install Capacitor
npm install @capacitor/core @capacitor/cli @capacitor/android

# Add Android platform
npx cap add android
npx cap copy android
npx cap open android
```

This opens **Android Studio** (download free from https://developer.android.com/studio)

### In Android Studio:
1. Click **Build → Generate Signed Bundle / APK**
2. Choose **Android App Bundle (.aab)**
3. Create a keystore (save this file safely — you need it forever!)
4. Build the release bundle

### Upload to Play Store:
1. Pay **$25 one-time fee** at https://play.google.com/console
2. Create new app → "V Learn Tuition Centre"
3. Upload the **.aab file**
4. Fill in:
   - App name: V Learn Tuition Centre
   - Short description: Quality tuition LKG–10th Std
   - Category: Education
   - Upload logo (512×512 PNG from the logo file)
5. Submit for review → approved in **3–7 days**

---

## 🍎 STEP 4 — iPhone App (Apple App Store)

> ⚠️ You need a **Mac computer** to build iOS apps

```bash
# In the vlearn-deploy folder:
npm install @capacitor/ios
npx cap add ios
npx cap copy ios
npx cap open ios
```

This opens **Xcode** (free on Mac App Store)

### In Xcode:
1. Select your device target
2. Set Bundle ID: `in.vlearn.tuitioncentre`
3. Product → Archive → Distribute App

### Upload to App Store:
1. Pay **$99/year** Apple Developer fee at https://developer.apple.com
2. Go to https://appstoreconnect.apple.com
3. New App → Upload your build
4. Fill details, upload 1024×1024 logo
5. Submit for review → approved in **1–3 days**

---

## 💰 COST SUMMARY

| Item | Cost |
|------|------|
| Website hosting (Vercel) | FREE |
| Custom domain .in | ₹800/year |
| Google Play Store | $25 one-time (~₹2,100) |
| Apple App Store | $99/year (~₹8,200) |
| **Total (first year)** | **~₹11,000** |

---

## 🔧 STEP 5 — Real Backend (Optional — for production)

Currently the app stores data in memory (resets on refresh).
For a real live app with permanent data, you need a backend.

### Recommended: Firebase (FREE tier)
1. Go to **https://firebase.google.com**
2. Create project "vlearn-tuition"
3. Enable:
   - **Firestore** (database — stores students, marks, attendance)
   - **Authentication** (user login)
   - **Cloud Messaging** (real push notifications to parents)
4. Install: `npm install firebase`
5. Replace in-memory state with Firestore calls

### What Firebase gives you:
- ✅ Real login system (email + password)
- ✅ Data saved permanently (students, marks, attendance, fees)
- ✅ Real push notifications to parents' phones
- ✅ Real-time sync (teacher marks → parent sees in 1 second)
- ✅ FREE up to 50,000 users/day

---

## 📲 STEP 6 — Real WhatsApp Notifications

To send actual WhatsApp messages to parents when attendance is marked:

1. Sign up at **https://business.whatsapp.com/products/whatsapp-api**
   OR use **Twilio** (https://www.twilio.com/whatsapp) — ₹1–2 per message
2. When teacher saves attendance, call the API:
   ```
   "Hi [Parent Name]! ✅ [Student Name] attended V Learn today (2 Apr). 
   - Tharika Ma'am | V Learn | 9113587199"
   ```

---

## 📞 NEED HELP?

Contact a local developer in Bangalore to help with:
- Firebase backend setup: ~₹5,000–10,000
- Play Store submission: ~₹2,000
- Full deployment: ~₹15,000–25,000

Or contact on Fiverr/Upwork: search "React Firebase developer India"

---

## ✅ QUICK CHECKLIST

- [ ] Node.js installed
- [ ] Run `npm install` in vlearn-deploy folder
- [ ] Run `npm run build`
- [ ] Deploy to Vercel (website live)
- [ ] Add custom domain
- [ ] Create Google Play account
- [ ] Build Android APK
- [ ] Upload to Play Store
- [ ] (Optional) Firebase backend
- [ ] (Optional) Real WhatsApp notifications

---

**V Learn Tuition Centre** | Tharika.P (B.Sc, B.Ed)
📍 #578, 11th Cross, 7th Main, Vinayaka Layout, Nagharbhavi, Blr-72
📞 9113587199
