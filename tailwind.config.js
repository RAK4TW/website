/**
 * Tailwind CSS configuration for the website project.
 *
 * The original static site used a set of CSS custom properties defined in
 * `src/app/globals.css`.  Those variables are mapped to Tailwind's theme
 * values so that we can use utility classes throughout the new Next.js
 * application.
 */

/** @type {import('tailwindcss').Config} */
const config = {
    content: [
        // Scan all files in the app router and components directories for class names
        './src/app/**/*.{js,ts,jsx,tsx}',
        './src/components/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                background: 'var(--background)',
                foreground: 'var(--foreground)',
            },
            fontFamily: {
                sans: ['var(--font-sans)', 'Arial', 'Helvetica', 'sans-serif'],
                mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
            },
        },
    },
    plugins: [],
};

module.exports = config;