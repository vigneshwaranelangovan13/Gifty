# Overview

Giftify is a comprehensive multi-purpose gift registry platform built as a full-stack web application. The platform enables users to create gift registries for weddings, birthdays, baby showers, and any celebration. Features include ChatGPT-style interface, QR code sharing, Indian UPI payment integration with mandatory payment details for funding-enabled gifts, seamless guest payment experience through popular Indian payment apps, and confetti animations for successful gift additions. The platform is production-ready with PostgreSQL database support and demo authentication mode for deployment.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side is built with React 18 using TypeScript and Vite as the build tool. The application uses a component-based architecture with the following key design decisions:

- **Routing**: Wouter for lightweight client-side routing with three main routes (home, build list, find list)
- **State Management**: TanStack React Query for server state management and data fetching
- **UI Framework**: Shadcn/ui components built on top of Radix UI primitives for accessibility and customization
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

## Backend Architecture
The server-side follows a RESTful API design pattern using Express.js with TypeScript:

- **Server Framework**: Express.js with middleware for JSON parsing, CORS, and request logging
- **API Design**: RESTful endpoints for gift lists, gifts, cash funds, and testimonials
- **Validation**: Zod schemas for request validation and type safety
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Development Setup**: Vite integration for hot module replacement in development

## Data Storage Solutions
The application uses a flexible storage abstraction pattern:

- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Design**: Relational schema with separate tables for users, gift lists, gifts, cash funds, and testimonials
- **Connection**: Neon serverless PostgreSQL for cloud-native database hosting
- **Migrations**: Drizzle Kit for database schema migrations and version control
- **Storage Interface**: Abstract storage interface allowing for different implementations (currently supports in-memory for development)

## External Dependencies

### Database and ORM
- **Drizzle ORM**: Type-safe database operations with PostgreSQL dialect
- **Neon Database**: Serverless PostgreSQL hosting platform
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### UI and Design System
- **Radix UI**: Headless UI primitives for accessibility and customization
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: Utility for creating variant-based component APIs

### Development and Build Tools
- **Vite**: Fast build tool and development server with HMR support
- **TypeScript**: Static typing for enhanced developer experience
- **Replit Integration**: Development environment plugins for Replit platform

### Validation and Forms
- **Zod**: Schema validation library for runtime type checking
- **React Hook Form**: Performant form library with minimal re-renders
- **Hookform Resolvers**: Integration between React Hook Form and Zod

### Additional Integrations
- **QRCode**: QR code generation library for registry sharing
- **Date-fns**: Date manipulation and formatting utilities
- **CMDK**: Command palette component for enhanced user experience
- **Embla Carousel**: Touch-friendly carousel component for gift displays
- **UPI Payment System**: Indian payment integration supporting GPay, PhonePe, Paytm, Amazon Pay
- **Image Upload Support**: QR code image upload functionality for payment methods

## Key Features

### Core Functionality
- **Multi-Purpose Registries**: Support for weddings, birthdays, baby showers, and any celebration
- **Simplified Registry Creation**: ChatGPT-style prompt interface for instant registry creation
- **Gift Management**: Text-based gift addition with title, price, URL, notes, and UPI payment integration
- **Mandatory UPI Payments**: Required UPI ID and QR code for funding-enabled gifts
- **Instant Publishing**: One-click registry publishing for guest access
- **Guest Payment Interface**: UPI payment modal with QR code scanning and payment app support

### Sharing & QR Code System
- **QR Code Generation**: Automatic QR code creation upon registry publishing
- **Multi-Platform Sharing**: Direct sharing to WhatsApp, Facebook, Twitter, Instagram, and Email
- **Copy & Download Options**: QR code image copying and downloading for print materials
- **Link Sharing**: Direct URL copying for digital distribution
- **Social Media Integration**: Platform-specific sharing URLs and messages

### User Experience
- **No Authentication Required**: Instant access without sign-up barriers
- **Mobile-Responsive Design**: Optimized for all device sizes
- **Wedding-Themed Design**: Blue and heart-themed visual elements
- **Toast Notifications**: User feedback for all actions
- **Real-time Updates**: Live gift list updates and status changes
- **Owner vs Guest Views**: Authenticated users see editing interface; guests see read-only view
- **Simplified Button Styling**: Only hero CTA uses animated borders; all other buttons use standard styling
- **Clean Management Interface**: "Manage Your Registry" page with minimal design matching user's preferred layout
- **Publish Flow**: Publish Registry button redirects to success/celebration page after publishing is complete
- **Google Forms Feedback Integration**: Success page includes feedback form with user's actual Google Form URL
- **Guest Funding Amount Input**: Guests can record contributions with name, amount, and message fields
- **Real-time Funding Progress**: Dynamic progress bars show funding status to both owners and guests