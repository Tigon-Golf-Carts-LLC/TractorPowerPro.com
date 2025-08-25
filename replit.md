# Overview

This is a modern full-stack web application for an equipment rental business specializing in small and mid-size construction equipment like skid steers and backhoes. The application features a React frontend with TypeScript, an Express.js backend, and uses PostgreSQL with Drizzle ORM for data management. The site allows customers to browse equipment, view detailed specifications, and submit rental inquiries.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Framework**: shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **Routing**: wouter for client-side routing (lightweight React router alternative)
- **State Management**: TanStack Query (React Query) for server state management and API caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form schemas
- **Design System**: Custom design tokens with brand colors (orange primary, dark secondary) and consistent spacing/typography

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Development Server**: Uses tsx for TypeScript execution in development
- **API Design**: RESTful API with structured error handling and request logging middleware
- **Data Layer**: Abstracted storage interface pattern allowing for different implementations (currently in-memory storage for development)
- **Build Process**: esbuild for production bundling with ES modules support

## Data Storage Solutions
- **Database**: PostgreSQL configured via Drizzle ORM
- **Schema Management**: Drizzle Kit for database migrations and schema synchronization
- **Connection**: Neon Database serverless PostgreSQL adapter
- **Data Models**: Equipment catalog with specifications, categories, and availability tracking; Customer inquiry system for contact forms

## Authentication and Authorization
- **Current State**: No authentication system implemented yet
- **Session Management**: Infrastructure prepared with connect-pg-simple for PostgreSQL session storage
- **Architecture**: User schema defined but not actively used in current implementation

## External Dependencies
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Email/Communication**: No current integration (inquiries stored in database)
- **Image Hosting**: External URLs for equipment images (Unsplash for sample data)
- **Fonts**: Google Fonts integration (Inter, Open Sans, Fira Code, Architects Daughter)
- **Icons**: Lucide React icons and React Icons libraries
- **Development**: Replit-specific development tools and error handling