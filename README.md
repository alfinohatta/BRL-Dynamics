# BRL Dynamics - On-Chain Financial Reality for Brazil

This project is a modern, responsive landing page for BRL Dynamics, a platform for the BRLV stablecoin, designed to provide a secure and programmable infrastructure for the digital economy in Brazil.

## Project Category

This is a **web application (landing page)** built to showcase the services, features, and vision of BRL Dynamics. It is designed to be visually immersive and informative, targeting developers, enterprises, and financial institutions.

## Project Structure

The project follows a standard Next.js App Router structure.

```
/
├── public/               # Static assets
├── src/
│   ├── app/              # Main application source
│   │   ├── globals.css   # Global styles
│   │   ├── layout.tsx    # Root layout
│   │   └── page.tsx      # Main page component
│   ├── components/       # Reusable React components
│   │   ├── content-section.tsx # Wrapper for main content sections
│   │   ├── layout/         # Layout components (header, footer)
│   │   ├── sections/       # Individual page sections (Home, About, etc.)
│   │   └── ui/             # ShadCN UI components
│   ├── hooks/            # Custom React hooks
│   └── lib/              # Utility functions and constants
├── .env                  # Environment variables
├── next.config.ts        # Next.js configuration
├── package.json          # Project dependencies and scripts
└── tailwind.config.ts    # Tailwind CSS configuration
```

## Tools and Frameworks Used

- **Framework**: [Next.js](https://nextjs.org/) (with App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [ShadCN/UI](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/guide/packages/lucide-react)
- **Linting & Formatting**: ESLint and Prettier (integrated with Next.js)

## How to Develop and Run Locally

To get the project up and running on your local machine, follow these steps.

### Prerequisites

- [Node.js](https://nodejs.org/) (version 20 or later)
- [npm](https://www.npmjs.com/) (or your preferred package manager like Yarn or pnpm)

### 1. Clone the Repository

First, clone the project repository to your local machine.

```bash
git clone <repository-url>
cd <project-directory>
```

### 2. Install Dependencies

Install the project dependencies using npm.

```bash
npm install
```

### 3. Run the Development Server

Start the Next.js development server. The `--turbopack` flag is used for faster development builds.

```bash
npm run dev
```

The application will start on port `9002` by default. You can access it at [http://localhost:9002](http://localhost:9002). The app will automatically reload if you make any changes to the source files.

### 4. Build for Production

To create a production-ready build of the application, run the following command:

```bash
npm run build
```

This will generate an optimized build in the `.next` directory.

### 5. Run Production Build

To start the application in production mode, use:

```bash
npm run start
```

This will serve the optimized build, typically on port `3000`.
