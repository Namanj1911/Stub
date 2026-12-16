# Stub beta on Google Play — runbook

Written 2026-12-16. The step-by-step version of `ANDROID_LAUNCH.md` §4–§6,
now that `eas.json`, the Play assets and the listing draft exist
(`store/play/`). Tick boxes as you go. **You** = the owner; **Dev** = whoever
is working in the repo (a Claude session is fine).

Why Android first: Apple enrollment is blocked, Play is US$25 once versus
US$99 a year, and India is mostly Android. iOS resumes later on `GO_LIVE.md`
unchanged.

## What's already done in the repo

- `eas.json` with three profiles: `development` (dev client APK),
  `preview` (installable APK), `production` (AAB for Play, version code
  auto-incremented by EAS). Submit goes to the **internal** track as a draft.
- `app.json`: `runtimeVersion` policy set; storage and overlay permissions
  blocked so the app asks for nothing it doesn't use. Target SDK is 36 (read
  from React Native 0.81's build config), which meets Play's 2026 rule.
- Sentry source-map upload is disabled in every build profile, so builds
  don't fail without a Sentry account. Crash reporting stays off (no DSN),
  which keeps Data safety at "No data collected".
- Profile's name edit works on Android (finding A1).
- Play icon, feature graphic, listing text and every App content answer:
  `store/play/LISTING.md`.

## Your steps, in order

### A. Accounts (one evening, about ₹2,200)

1. [ ] **Android phone in hand.** Borrow one if you can. Play requires a new
   personal account to verify a real Android device, and you need it to see
   the app anyway.
2. [ ] **Expo account** at expo.dev (free). Turn on 2FA.
3. [ ] **Google Play Console** at play.google.com/console → personal
   account → pay US$25 → identity verification (PAN or Aadhaar-linked ID,
   can take a few days) → device verification via the Play Console app on
   the Android phone. Turn on 2FA on that Google account.
4. [ ] **GitHub Pages** for the privacy policy: repo Settings → Pages →
   Deploy from a branch → `main`, folder `/docs`. Then open
   https://namanj1911.github.io/Stub/ and check it loads.
5. [ ] **Start recruiting 15–20 Android testers now.** Each needs a Gmail
   address. They must keep the app installed and opted in for 14 straight
   days, so pick people who will. Collect their Gmail addresses in a list.

### B. First build (30 minutes of your time, builds run in Expo's cloud)

On your Mac, in the `stub-app` folder:

```sh
npm install -g eas-cli
eas login
eas init                    # links the project; adds extra.eas.projectId to app.json — commit that
eas build -p android --profile preview
```

6. [ ] When the build finishes, open its link on the Android phone and
   install the APK. **Walk every screen** using the checklist at the end of
   this page. Anything broken: tell Dev, fix, rebuild `preview`.
7. [ ] When the phone run is clean, build the store version:
   `eas build -p android --profile production`. Answer **yes** when EAS
   offers to generate a keystore. EAS keeps it; never delete the Expo project.

### C. Play Console (one or two hours, mostly forms)

8. [ ] **Create app**: name from `store/play/LISTING.md`, default language
   English (India) or English (US), App, Free. Accept the declarations.
9. [ ] **Store listing**: paste the texts, upload `icon-512.png`,
   `feature-graphic-1024x500.png`, and at least 2 phone screenshots taken on
   the Android phone.
10. [ ] **App content**: answer every item exactly as in the table in
    `LISTING.md`.
11. [ ] **Internal testing** → Testers → create an email list with yourself
    → Create new release → upload the `.aab` (download it from the build page
    on expo.dev) → accept Play App Signing → release notes → Save → Review →
    Roll out. Open the opt-in link on your phone and install from Play.
    *The first upload must be manual. Later ones can be `eas submit -p
    android` once a Google service-account key is added to Expo
    (docs.expo.dev/submit/android).*
12. [ ] **Closed testing** → create a track (e.g. "Beta") → add the tester
    email list → countries: India (add others if testers live elsewhere) →
    promote the internal release → send for review. Google reviews it (hours
    to a few days).
13. [ ] When approved, copy the opt-in link and send it with the message in
    `LISTING.md`. **Day 0 is when the 12th tester has opted in.** Track who
    installed.

### D. The 14 days and after

14. [ ] Ship **at least two updates** during the window (bump nothing by
    hand: `eas build -p android --profile production`, then upload or
    `eas submit`). Keep a short log of tester feedback and what changed; the
    production application asks for it.
15. [ ] Day 14+: Dashboard → **Apply for production**. Answer honestly about
    the test. Allow about a week.
16. [ ] Production release with a staged rollout (start at 20%).

## Phone checklist for step 6

From `ANDROID_LAUNCH.md` §2 and `REVIEW_FINDINGS_2026-11-16.md`. None of
these has been seen on an Android device yet.

- [ ] Setup flow, including the name step with the keyboard open (A13)
- [ ] Notification permission prompt appears after setup (A16/R2). If it
      never appears, that is the top fix
- [ ] A budget nudge and a milestone arrive, with the right icon, also after
      the phone idles for an hour (A4, A5, A6)
- [ ] Profile → tap your name → edit and save (A1, new sheet)
- [ ] Profile → Privacy and Support links open (A17)
- [ ] Tab bar and SOS button clear the gesture bar; hardware Back works on
      SOS, Backfill, Nicotine and Setup (A8)
- [ ] Export from Profile opens the share sheet (A10: fine for new testers,
      breaks only after months of history)
- [ ] Haptics feel sane (A15); medals and cards look acceptable without iOS
      shadows (A7)

## Known open items that do not block the beta

- **Export at large size / no import (R4, A10).** Testers start with empty
  history, so the 1 MB share limit is months away. Fix before production.
- **Onboarding promises craving-window nudges that aren't built (R3).**
  Change the copy before the closed test if not built by then.
- **EAS Update (OTA) is not configured.** Optional: `eas update:configure`
  lets JS-only fixes skip Play review during the 14 days. It adds an Expo
  server to the app's network traffic, so re-read the Data safety answer
  before turning it on.
