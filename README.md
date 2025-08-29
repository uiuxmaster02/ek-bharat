# EK Bharat

A modern Next.js application built with TypeScript, featuring a marketing site and dashboard.

## Features

- 🚀 **Next.js 14** with App Router
- 📝 **TypeScript** for type safety
- 🎨 **Tailwind CSS** for styling
- 📱 **Responsive Design**
- 🔐 **Route Groups** for organized routing
- 🏗️ **Component Architecture**
- 🌐 **API Routes**

## Project Structure

```
ek-bharat/
├── app/
│   ├── (marketing)/          # Marketing pages route group
│   │   ├── about/
│   │   │   └── page.tsx      # /about
│   │   ├── pricing/
│   │   │   └── page.tsx      # /pricing
│   │   └── page.tsx          # /
│   ├── (dashboard)/          # Dashboard route group
│   │   ├── _components/      # Private folder for dashboard components
│   │   │   └── sidebar.tsx
│   │   ├── settings/
│   │   │   └── page.tsx      # /settings
│   │   ├── layout.tsx        # Dashboard-specific layout
│   │   └── page.tsx          # /dashboard
│   ├── api/
│   │   ├── users/
│   │   │   └── route.ts      # API endpoint: /api/users
│   │   └── route.ts          # API endpoint: /api
│   ├── favicon.ico
│   ├── global-error.tsx      # Global error UI
│   ├── layout.tsx            # Root layout
│   ├── loading.tsx           # Global loading UI
│   └── not-found.tsx         # Not found UI
├── components/               # Reusable UI components
│   └── ui/
│       ├── button.tsx
│       ├── card.tsx
│       └── input.tsx
├── lib/                      # Utilities and helper functions
│   └── utils.ts
├── public/                   # Static assets
├── styles/                   # Global CSS files
│   └── globals.css
├── .env.local                # Environment variables
├── next.config.mjs           # Next.js configuration
├── package.json
└── tsconfig.json
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install Tailwind CSS:**
   ```bash
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Available Routes

### Marketing Pages
- `/` - Home page
- `/about` - About page
- `/pricing` - Pricing page

### Dashboard
- `/dashboard` - Main dashboard
- `/settings` - Settings page

### API Endpoints
- `GET /api` - API information
- `GET /api/users` - Get users (with pagination)
- `POST /api/users` - Create user
- `PUT /api/users` - Update user
- `DELETE /api/users?id=1` - Delete user

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **React** - UI library

## Development

The project uses:
- Route Groups for logical organization
- Server and Client Components
- API Routes for backend functionality
- Responsive design with Tailwind CSS
- TypeScript for better developer experience

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.
