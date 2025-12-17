# Habit Tracker

A beautiful, minimalist habit tracking web application built with React 18, Vite, and Tailwind CSS.

## Features

- ✨ Clean, modern UI with soft colors and rounded corners
- 📝 Add new habits with auto-suggested emojis
- ✅ Daily checkboxes that reset at midnight
- 🔥 Streak counter for consecutive days
- 💾 Data persistence using localStorage
- 🎉 Celebration animation when completing habits
- 📱 Fully responsive design
- 🗑️ Delete habits with confirmation

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS v4** - Styling
- **localStorage** - Data persistence

## How It Works

- Habits are stored in browser localStorage
- Daily checkboxes automatically reset at midnight
- Streaks are calculated based on consecutive days of completion
- Emojis are auto-suggested based on habit name keywords

## License

MIT

