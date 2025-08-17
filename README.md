# Wedding Gift Registry

A simplified wedding gift registry platform that allows couples to quickly create and share gift lists via QR codes and social media.

## Features

- **Instant Registry Creation**: ChatGPT-style interface for quick registry setup
- **No Authentication Required**: Get started immediately without sign-up barriers
- **Gift Management**: Add gifts with title, price, store URL, and notes
- **QR Code Sharing**: Automatic QR code generation for easy sharing
- **Multi-Platform Sharing**: Direct sharing to social media platforms
- **Mobile Responsive**: Works seamlessly on all devices
- **Guest View**: Clean interface for wedding guests to browse gifts

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Shadcn/ui** components for consistent UI
- **Wouter** for lightweight routing
- **TanStack React Query** for server state management
- **React Hook Form** with Zod validation

### Backend
- **Express.js** with TypeScript
- **PostgreSQL** with Drizzle ORM
- **Neon Database** for cloud hosting
- **Zod** for request validation

### Key Libraries
- **QRCode** for QR code generation
- **Lucide React** for icons
- **Date-fns** for date utilities

## Getting Started

### Prerequisites
- Node.js 18+ 
- PostgreSQL database (or Neon account)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/wedding-gift-registry.git
cd wedding-gift-registry
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
# Copy and configure your database URL
DATABASE_URL="your-postgresql-connection-string"
```

4. Push database schema:
```bash
npm run db:push
```

5. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5000`

## Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── lib/            # Utility functions and query client
│   │   ├── pages/          # Page components
│   │   └── index.css       # Global styles and theme
│   └── index.html          # HTML entry point
├── server/                 # Backend Express application
│   ├── db.ts              # Database connection
│   ├── index.ts           # Server entry point
│   ├── routes.ts          # API routes
│   ├── storage.ts         # Data storage interface
│   └── vite.ts            # Vite integration
├── shared/                 # Shared types and schemas
│   └── schema.ts          # Database schema and validation
├── package.json           # Dependencies and scripts
├── tailwind.config.ts     # Tailwind configuration
├── drizzle.config.ts      # Database configuration
└── vite.config.ts         # Vite configuration
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run db:push` - Push database schema changes
- `npm run db:studio` - Open Drizzle Studio for database management

## How It Works

### For Couples (Registry Creators)
1. Visit the homepage and click "Create a list"
2. Add gifts with details (title, price, store URL, notes)
3. Publish the registry to make it accessible to guests
4. Share via QR code, social media, or direct link

### For Guests
1. Scan QR code or visit shared link
2. Browse the couple's gift registry
3. Click "View Item" to visit the store and purchase

## Database Schema

The application uses PostgreSQL with the following main tables:

- **users**: User accounts (for future Google OAuth integration)
- **registries**: Gift registry information
- **gifts**: Individual gift items in registries
- **sessions**: Session storage for authentication

## Configuration

### Tailwind CSS
The app uses a custom wedding theme with:
- Primary color: Wedding Blue (`hsl(213, 78%, 58%)`)
- Secondary color: Wedding Pink (`hsl(334, 82%, 60%)`)
- Custom animations and gradients

### Database
Uses Drizzle ORM with PostgreSQL for:
- Type-safe database operations
- Automatic schema migrations
- Relationship management

## Deployment

The application is designed to work on:
- **Replit** (recommended for quick deployment)
- **Vercel/Netlify** (frontend) + **Railway/Supabase** (backend)
- **Docker** containers
- Traditional **VPS** hosting

### Environment Variables for Production
```bash
DATABASE_URL="your-production-database-url"
NODE_ENV="production"
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Inspired by modern gift registry platforms
- Built with love for couples planning their special day
- Thanks to the open-source community for the amazing tools and libraries