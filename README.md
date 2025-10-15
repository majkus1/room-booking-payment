# 🏨 Hotel Room Booking System

A modern, full-stack hotel room booking application with integrated payment processing.

**Live Demo:** [https://hotelbookingroom.vercel.app/](https://hotelbookingroom.vercel.app/)

## ✨ Features

- **Room Selection** - Browse and select from various room types
- **Real-time Booking** - Instant room reservation with form validation
- **Payment Integration** - Secure Stripe payment processing
- **Email Notifications** - Automated booking and payment confirmations
- **Responsive Design** - Works seamlessly on all devices
- **Persistent Cart** - Bookings saved across browser sessions

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Material-UI** - Modern UI components
- **Tailwind CSS** - Utility-first styling
- **Zustand** - Lightweight state management

### Backend
- **Next.js API Routes** - Serverless backend
- **Prisma** - Database ORM
- **PostgreSQL** - Database (Supabase)
- **Stripe** - Payment processing
- **Resend** - Email service

### Validation & Testing
- **Zod** - Schema validation
- **Jest** - Unit testing
- **React Testing Library** - Component testing

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Run database migrations
npx prisma migrate dev

# Seed the database
npm run seed

# Start development server
npm run dev
```

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test:watch
```

## 🏗️ Architecture

- **SOLID Principles** - Clean, maintainable code
- **Server-Side Rendering** - Fast initial page loads
- **API-First Design** - RESTful endpoints
- **Type Safety** - End-to-end TypeScript
- **Error Handling** - Comprehensive error management

## 📱 Screenshots

The application features a modern, responsive design with:
- Elegant room cards with detailed information
- Intuitive booking flow with real-time validation
- Secure payment processing via Stripe
- Professional email confirmations

## 🔧 Development

Built with modern development practices:
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Husky** - Git hooks
- **TypeScript** - Static type checking

## 📄 License

MIT License - feel free to use this project for learning or as a starting point.

---

**Perfect for showcasing modern web development skills to recruiters!** 🎯