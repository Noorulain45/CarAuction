# Car Auction App

A real-time car auction platform built with Next.js 15. Users can browse live auctions, place bids, list their own cars for auction, and manage their profile and wishlist.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **State Management**: Redux Toolkit + React Query
- **Forms**: React Hook Form + Zod
- **UI**: Tailwind CSS v4, Radix UI, shadcn/ui, Lucide React
- **Real-time**: Socket.IO client
- **HTTP**: Axios

## Features

- Browse and filter live/upcoming auctions
- Real-time bidding via WebSockets
- Sell a car by submitting a listing form
- User authentication (login/register) with auth guards
- Profile page with personal info, my cars, my bids, and wishlist
- Notifications via WebSocket

## Getting Started

### Prerequisites

- Node.js 18+
- A running backend API (default: `http://localhost:3000/api`)

### Installation

```bash
cd car-auction-frontend
npm install
```

### Environment

Create a `.env.local` file in the `car-auction-frontend` directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

### Running

```bash
npm run dev     # development
npm run build   # production build
npm run start   # start production server
npm run lint    # lint
```

The app runs at `http://localhost:3001` by default (Next.js will pick the next available port if 3000 is taken by the API).

## Project Structure

```
src/
├── app/              # Next.js App Router pages
│   ├── auctions/     # Auction listing + single auction page
│   ├── auction-form/ # Create auction for a listed car
│   ├── sell-car/     # Car listing form
│   ├── profile/      # User profile
│   ├── login/
│   └── register/
├── components/       # UI components grouped by feature
├── constants/        # Shared dropdown options (makes, models, years…)
├── hooks/            # Custom hooks (auth guard, notifications, countdown)
├── redux/            # Redux store, slices, providers
└── lib/              # Utilities and socket helpers
```
