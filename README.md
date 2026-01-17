# Save a Dog Today - Dog Rescue & Community Help App

A friendly, simple web app focused on dog rescue and community help. Help connect dogs in need with nearby helpers, volunteers, and shelters.

## Features

- **Landing Page**: Clean, minimal design with two primary actions
- **Help a Dog Nearby**: Mark a dog's location with optional condition, photo, and notes
- **Find Help Around You**: Discover nearby shelters, volunteers, and active dog markers on an interactive map

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Leaflet** - Interactive maps
- **Figtree** - Google Font

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with Figtree font
│   ├── page.tsx            # Landing page
│   ├── help-dog/           # Help a Dog Nearby flow
│   └── find-help/          # Find Help Around You flow
├── components/
│   ├── DogIcon.tsx         # SVG dog illustration
│   ├── MapComponent.tsx    # Interactive map component
│   └── MapStyles.css       # Map-specific styles
└── package.json
```

## Design Principles

- Friendly, calm, non-judgmental tone
- Simple, minimal, mobile-first design
- Focus on empathy, ease, and quick action
- Avoid authoritative language

## Future Enhancements

- User accounts (optional)
- Real-time notifications
- Backend API integration
- Database for storing markers and helpers
- Messaging system between helpers
- Volunteer registration

## License

MIT