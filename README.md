# AutoSEO Publisher: AI-Powered Content Generation

AutoSEO Publisher is a powerful web application built with Next.js and Firebase that leverages generative AI to create, analyze, and manage SEO-optimized content. It provides a seamless workflow from content generation to publishing, designed for content creators, marketers, and SEO specialists.

![AutoSEO Dashboard Screenshot](https://placehold.co/800x400?text=AutoSEO+App+Screenshot)

## ✨ Key Features

-   **AI Content Generation**: Instantly generate high-quality articles on any topic using just a topic and a set of keywords.
-   **SEO Analysis**: Get an instant SEO score for your content, including keyword density and actionable suggestions for improvement.
-   **Internal Linking**: Automatically identifies opportunities and adds internal links to your content to improve on-site SEO.
-   **WordPress & Google Sheets Integration**: Seamlessly publish drafts to WordPress and track internal links with Google Sheets.
-   **Secure User Authentication**: Full user management system powered by Firebase Authentication, allowing users to sign up, log in, and manage their own content.
-   **Modern, Responsive UI**: A sleek and intuitive interface built with Next.js, ShadCN UI, and Tailwind CSS that works beautifully on any device.

## 🚀 Tech Stack

-   **Framework**: [Next.js](https://nextjs.org/) (App Router)
-   **Generative AI**: [Google AI & Genkit](https://firebase.google.com/docs/genkit)
-   **Backend & Database**: [Firebase](https://firebase.google.com/) (Authentication & Firestore)
-   **UI**: [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [ShadCN UI](https://ui.shadcn.com/), [Tailwind CSS](https://tailwindcss.com/)
-   **Styling**: HSL-based theme for easy customization.
-   **Forms**: [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/) for validation.

## ⚙️ Getting Started

This project is set up to run in a development environment like Firebase Studio.

### Prerequisites

-   Node.js (v18 or higher recommended)
-   An active Firebase project with Authentication (Email/Password) and Firestore enabled.

### Running the Application

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Environment Variables**:
    Create a `.env` file in the root of the project. You will need to populate it with your Firebase project credentials and any other required API keys for integrations.
    ```
    # Firebase configuration (if not using App Hosting auto-init)
    NEXT_PUBLIC_FIREBASE_API_KEY="..."
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="..."
    # ... and so on

    # WordPress & Google Sheets (optional)
    WORDPRESS_SITE_URL="..."
    WORDPRESS_APP_USER="..."
    WORDPRESS_APP_PASSWORD="..."
    GOOGLE_SHEET_URL="..."
    ```

3.  **Run the Development Server**:
    ```bash
    npm run dev
    ```

The application will be available at `http://localhost:9002` (or another port if 9002 is busy).

## 📁 Project Structure

```
.
├── src
│   ├── app/                # Next.js App Router pages and layouts
│   ├── ai/                 # Genkit AI flows and configuration
│   ├── components/         # Reusable React components (UI, dashboard, etc.)
│   ├── firebase/           # Firebase configuration, hooks, and providers
│   ├── hooks/              # Custom React hooks
│   └── lib/                # Utility functions and shared libraries
├── public/                 # Static assets
├── .env                    # Environment variables (not committed)
├── next.config.ts          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
└── tsconfig.json           # TypeScript configuration
```

This project was bootstrapped and developed in **Firebase Studio**.
