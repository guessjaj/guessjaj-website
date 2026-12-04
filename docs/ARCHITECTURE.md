# Future studio platform

The live site is a static public website. It can be hosted on GitHub Pages at [guessjaj.com](https://guessjaj.com/). Accounts, scheduling, and payments are not built yet. The shapes in `src/types/platform.ts` are the contract for that later work. Nothing in the public site reads or writes them.

## What ships now

- Home, biography, proposed lesson paths, teaching approach, and an inquiry form.
- Content lives in `src/data/site.ts`. Prices, phone, email, address, and social links stay empty until Narges confirms them.
- The inquiry form does not call a server. With no studio email, it copies the message. After `contact.email` is set, it opens the visitor’s email app. It never shows a fake “sent” state.
- The production build is a static `dist/` folder. `base` in `vite.config.ts` stays `/` because the custom domain is served from the root.

## What stays out until it is needed

Do not add Supabase, Stripe, authentication, or a database to this version. Do not put API keys in frontend code. Do not store card numbers. When payments exist, use Stripe Checkout or Stripe’s hosted invoice page and keep only a provider reference, amount, and status.

GitHub Pages can keep serving the public pages. The private platform needs a real backend. A practical split is:

- This React app remains the interface.
- Supabase (or a similar service) provides authentication, the database, and row-level security.
- Stripe handles money.
- A small server-side function creates checkout sessions and writes payment status. The browser never sees the secret key.

## Roles

| Role | Can see |
| --- | --- |
| Teacher | Every student, lesson, note, and payment summary |
| Student | Only their own lessons, shared feedback, practice, and payments |
| Guardian | Only the children linked to them: schedule, shared feedback, practice, and invoices |

Private teacher notes stay private. Shared feedback is a separate field.

## Phases

1. **Public website.** This version. Publish guessjaj.com.
2. **Accounts.** Teacher, student, and guardian login. Student profiles. Role checks on every query, not only in the interface.
3. **Lessons.** Availability, bookings, recurring lessons, rescheduling, cancellation rules, and a calendar that cannot double-book.
4. **Learning.** Shared feedback, practice assignments, pieces, goals, and progress history.
5. **Payments.** One-time lessons, packages, or monthly tuition — whichever Narges actually uses. Receipts, balances, and refunds through Stripe.
6. **Studio operations.** Reminders, parent notices, and simple revenue reports.

## Confirm with Narges before Phase 2

- Does she teach children, adults, or both?
- Are lessons in person, online, or both?
- Does she charge per lesson, by the month, or in packages?
- Can students request times, or does she schedule them?
- Do parents need their own login?

Those answers change the data model. They should not be guessed in code.
