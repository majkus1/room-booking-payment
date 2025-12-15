# Hotel Room Booking System

Hotel room booking app with Stripe payment integration.

**Live version:** [https://hotelbookingroom.vercel.app/](https://hotelbookingroom.vercel.app/)

## Features

- Browse and select rooms
- Real-time booking
- Stripe payments
- Email notifications after booking
- Responsive design
- Cart saved in browser

## Tech Stack

**Frontend:** Next.js 15, TypeScript, Material-UI, Tailwind CSS, Zustand

**Backend:** Next.js API Routes, Prisma, PostgreSQL (Supabase), Stripe, Resend

**Tools:** Zod, Jest, React Testing Library

## Payment Testing

For payment testing use Stripe test cards:
- **Success:** `4242 4242 4242 4242`
- **Declined:** `4000 0000 0000 0002`
- **Requires authentication:** `4000 0025 0000 3155`

Any future expiry date, CVC 123, ZIP 12345.

---

MIT License
