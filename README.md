# StrumHub: a protected video-course platform for a guitar tutor

> "StrumHub" is a placeholder brand name until the tutor chooses a final one.

A full-stack web app where a guitar tutor sells video courses and learners buy and watch them. It has a learner side (browse, buy, watch) and a tutor-only admin side (courses, lessons, notices, pricing). Built as a real-world project for a real tutor, in small phases, on a zero-fee stack.

**Live preview:** https://guitar-platform-phi.vercel.app
**Status:** Phase 3 of 7 in progress (real authentication done, roles and database next). Not production-ready yet. See [Known limitations](#known-limitations).

---

## Why this project exists

A tutor teaching guitar through recorded videos wants five things:

1. DRM (Digital Rights Management)
2. Encrypted video streaming
3. Screenshot and screen-recording protection
4. Download restriction
5. Dynamic watermark and device limit

The interesting part is not copying a template. It is deciding **what can and cannot be protected on the web**, and building layers that make piracy hard, traceable and unattractive, within a tiny budget. See the [threat model](#threat-model).

---

## Features

### Learner side
- [x] Landing page, course catalog, course detail page with lesson list and free-preview badges
- [x] Real signup, login and logout (email and password)
- [x] Logged-out visitors are redirected away from protected pages and sent back after login
- [x] Dashboard with enrolled courses, progress bars and a notices feed
- [x] Lesson player page with a moving viewer watermark (preview version)
- [ ] Profile menu in the header, profile page, change password
- [ ] Purchase flow and unlocking paid lessons
- [ ] Resume playback, bookmarks, lesson notes

### Tutor (admin) side
- [x] Admin layout, overview stats, course list, new-course form, notices manager (UI with sample data)
- [ ] Tutor-only access (role check)
- [ ] Real course, lesson and notice storage
- [ ] Video upload, notes and PDF attachments
- [ ] Pricing, coupons and sales
- [ ] Learner management and device reset

### Protection layers (planned)
- [ ] Encrypted, signed, expiring video URLs
- [ ] Server-issued dynamic watermark per viewer
- [ ] Device limit and one active stream per account
- [ ] DRM add-on when revenue justifies the cost

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router), React, TypeScript |
| Styling | Tailwind CSS |
| Auth and database | Supabase (Auth with `@supabase/ssr`, Postgres planned) |
| Hosting | Vercel |
| Video (planned) | Bunny Stream with signed, expiring URLs |
| Payments (planned) | Razorpay (test mode first) |

---

## How authentication works

- Email and password signup and login run as **server actions**, so credentials are handled on the server.
- Passwords are never stored by this app. Supabase keeps only a salted hash.
- A `proxy.ts` (Next.js 16's replacement for `middleware.ts`) refreshes the session and guards `/dashboard` and `/admin`. It verifies the session token on the server and does not trust the raw cookie.
- Login returns the **same error** for a wrong email and a wrong password, so nobody can probe which emails have accounts.
- The `?next=` redirect after login accepts only paths inside this site, which prevents open-redirect abuse.
- Only the Supabase **publishable** key is used in this project. No secret or service-role key is ever placed in browser code.

---

## Threat model

No web technology can fully stop a determined person from copying a video they can watch. A phone camera pointed at a screen always works. The goal is to stop casual sharing, make leaks traceable, and spend security money only when there is revenue to protect.

| Threat | Layer | Phase |
| --- | --- | --- |
| Pasting or sharing a direct video link | Signed, expiring URLs, no public file links | 4 |
| Downloader tools and browser extensions | Encrypted streaming; DRM later | 4, 7 |
| Sharing one login across many people | Device limit, one active stream | 6 |
| Leaking via screen recording | Moving watermark with the viewer's identity makes leaks traceable | 6 |
| Removing the on-page watermark in dev tools | The preview watermark is a client-side overlay and can be deleted. It needs a server-issued watermark, and ideally one burned into the stream | 6 |
| Screenshots and recording on phones | DRM (black frames) and a native app (`FLAG_SECURE` on Android) | 7 |
| Admin access by normal users | Tutor role check, enforced on the server | 3 |

---

## Project structure

```
app/
  page.tsx                      landing page
  courses/                      catalog and course detail ([slug])
  watch/[courseSlug]/[lessonId] lesson player
  login/  signup/               auth screens
  auth/actions.ts               server actions: login, signup, logout
  dashboard/                    learner dashboard and notices
  admin/                        tutor panel (overview, courses, notices)
components/                     SiteHeader, AuthForm, VideoPlayer
lib/
  site.ts                       brand name and copy in one place
  data.ts                       sample data (replaced by the database)
  supabase/                     browser, server and proxy clients
proxy.ts                        session refresh and route protection
```

---

## Getting started

**Requirements:** Node.js 20+ and a free Supabase project.

```bash
git clone https://github.com/ragnesis/guitar-platform.git
cd guitar-platform
npm install
```

Create `.env.local` in the project root:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key
```

Then run:

```bash
npm run dev
```

Open http://localhost:3000.

Before pushing changes, run `npm run build`. Vercel runs the same production build.

**Supabase setup notes**
- Under Authentication, set the Site URL to the deployed address and add `http://localhost:3000/**` and the deployed address with `/**` to the Redirect URLs.
- Supabase's built-in email sender is limited to a few emails per hour and is for testing only. During development, turn Confirm email off. Before launch, connect a custom SMTP provider and turn it back on.

---

## Roadmap

| Phase | Scope | Status |
| --- | --- | --- |
| 1 | Setup, GitHub, Vercel deploy | Done |
| 2 | Frontend for learner and admin with sample data | Done |
| 3 | Real backend: auth (done), roles, database, working admin | In progress |
| 4 | Video upload and signed playback (Bunny Stream) | Planned |
| 5 | Payments (Razorpay) and lesson unlocking | Planned |
| 6 | Protection: server watermark, device limit, one stream | Planned |
| 7 | Later: DRM, Android app, coupons, analytics, certificates | Planned |

---

## Known limitations

- `/admin` currently requires login but not a tutor role, so any logged-in user can open it. The role check is next.
- Courses, lessons and notices are sample data. What the admin panel posts is not stored and does not reach the learner side yet.
- The watermark is a client-side preview and the viewer name is hardcoded.
- No video is hosted yet, so the player shows a placeholder.
- No payments, no change-password or forgot-password flow yet.
- Email confirmation is relaxed in development and needs a custom SMTP provider and a domain before launch.

---

## What I learned

- Deciding what to protect, and what to honestly say can't be protected, matters more than a vague "secure" claim.
- App Router layouts and dynamic routes (`[slug]`) let one file serve every course.
- Next.js 16's Cache Components rule that `params` is read inside `<Suspense>`, and its rename of middleware to `proxy.ts`.
- Server actions for auth, session verification on the server, and why login errors should not reveal which emails exist.
- Public versus secret keys, and keeping secrets out of the repo.

---

## License

All rights reserved for now. A license will be added when the project is made public.
