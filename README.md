# DealSync - UGC Deal Tracker

A mobile-first web application for UGC (User Generated Content) Creators to track brand deals, deliverables, and payments.

![DealSync Preview](preview.png)

## Features

- 📊 **Kanban Board** - Visual deal pipeline with 8 stages from Pitch to Paid
- 💰 **Money Bar** - Track Potential, Pending, and Collected revenue at a glance
- 📱 **Mobile-First** - Designed for on-the-go creators with thumb-friendly controls
- 🌙 **Dark Mode** - Beautiful "Creator Dark Mode" with neon accents
- 💾 **LocalStorage** - Your data persists locally in your browser
- ✨ **Drag & Drop** - Easily move deals between stages (or use buttons on mobile)

## Deal Stages

1. 📤 **Pitch Sent** - Outreach phase
2. 🤝 **Negotiating** - Discussing rates
3. 📦 **Product En Route** - Waiting for shipment
4. 🎬 **To Film** - Product arrived, ready to create
5. 👀 **In Review** - Draft sent to brand
6. ✅ **Posted** - Live on social
7. 📧 **Invoice Sent** - Waiting for payment
8. 💰 **Paid** - Complete!

## Tech Stack

- **React 18** with Vite
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **@dnd-kit** for drag and drop
- **LocalStorage** for data persistence

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Usage

1. Click the **+** button to create a new deal
2. Fill in the brand name, rate, deliverables, and other details
3. Use the **Next** / **Back** buttons on cards to move deals through stages
4. Track your revenue in the Money Bar at the top
5. Tap any card to edit its details

## License

MIT



