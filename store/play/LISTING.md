# Google Play listing and App content answers (draft)

Drafted 2026-12-16 for the first closed test. Paste into Play Console. Every
claim here matches what the app does today; re-check this page whenever a
feature or a data flow changes. Framing rule (GO_LIVE §3, ANDROID_LAUNCH §5):
always a way to smoke less and quit, never a neutral smoking log.

## Assets in this folder

| File | Play Console field | Spec |
|---|---|---|
| `icon-512.png` | App icon | 512×512 PNG, no transparency |
| `feature-graphic-1024x500.png` | Feature graphic | 1024×500 PNG, no transparency |
| *(to shoot)* | Phone screenshots | 2 to 8, from the Android build, 9:16. Suggested set: Today with the budget ring, logging a half, Goal with the quit date, Money saved, Health timeline, SOS timer |

## Store listing

**App name** (30 max): `Stub: Smoke Less, Then Quit` (27)
Fallback if that collides: `Stub – Quit Smoking Slowly` (26)

**Short description** (80 max, 77 used):

> Cut down one cigarette at a time, with a daily budget that tapers to zero.

**Full description** (about 1,900 of 4,000):

> Stub helps you quit smoking gradually instead of all at once.
>
> Tell Stub how many you smoke today and how fast you want to cut down. It
> gives you a daily budget that tapers week by week until it reaches zero, and
> it adjusts to what you actually smoke rather than pretending a bad day didn't
> happen.
>
> WHAT IT DOES
> • Log a cigarette in one tap, including the half or third you shared
> • A daily budget that shrinks on the pace you pick: Chill, Steady or Beast
> • A quit date worked out from your real numbers, not wishful thinking
> • Money saved, counted in rupees from your brand's printed price
> • A health timeline of what your body recovers, and when
> • An SOS button with a craving timer for the hard minutes
> • Gentle reminders and milestone notifications, all scheduled on your phone
> • A sense of humour: Stub roasts the habit, never you
> • Nicotine and tar figures for common Indian brands
>
> PRIVATE BY DESIGN
> No account. No sign-in. No ads. No analytics. Everything you log stays on
> your phone and is never sent anywhere. Uninstalling or using Reset erases it.
>
> WHO IT'S FOR
> Adults (18+) who smoke and want to cut down or quit. Stub does not sell,
> promote or encourage tobacco use.
>
> Stub gives general information, not medical advice. For help quitting, talk
> to a doctor or call India's National Tobacco Quit Line on 1800-11-2356
> (toll-free).
>
> Questions or feedback: stubapp.help@gmail.com

**Category:** Health & Fitness · **Tags:** pick the quit-smoking / habit
tracker ones Play offers.
**Contact email:** stubapp.help@gmail.com
**Website / privacy policy:** https://namanj1911.github.io/Stub/

## App content (Policy → App content)

| Declaration | Answer |
|---|---|
| Privacy policy | `https://namanj1911.github.io/Stub/` (live only after GitHub Pages is on) |
| Ads | No, the app does not contain ads |
| App access | All functionality is available without special access |
| Content rating | Fill the IARC questionnaire honestly. Category: "All other app types". Say yes to references to tobacco. Do not soften answers to lower the rating |
| Target audience and content | 18 and over only. Not designed for children |
| Data safety | Does the app collect or share user data? **No.** Is data encrypted in transit? Not applicable (nothing is sent). Can users request deletion? Answer that data never leaves the device and Reset in Profile deletes it |
| Health apps | Declare it. Pick the habit / addiction-cessation style category that fits (wording in Console changes; choose the closest to "smoking cessation" or "habit tracking"). Not a medical device, no medical claims |
| Government app | No |
| Financial features | None |
| News app | No |

**Data safety stays "No data collected" only while Sentry has no DSN.** The
EAS profiles do not set `EXPO_PUBLIC_SENTRY_DSN`, so crash reporting is off.
If it is turned on, update the privacy page and this declaration first.

## Closed-test notes (for testers)

Opt-in message to send with the link:

> I'm testing Stub, an app that helps you cut down on cigarettes slowly. It
> needs at least 12 people to keep it installed for 14 days before Google lets
> me publish it. Please: 1) open this link and tap "Become a tester",
> 2) install Stub from the Play Store link on that page, 3) use it once a day
> for two weeks, and tell me what annoys you. Nothing you log leaves your phone.

Release notes for the first closed-test build:

> First beta. Log, budget, quit date, money saved, health timeline and SOS
> timer. Tell us what's confusing or broken: stubapp.help@gmail.com
