/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                navy: {
                    900: '#0A0E17',
                    800: '#0d131f',
                    700: '#151d2e',
                }
            },
            fontFamily: {
                sans: ['Inter', 'Outfit', 'sans-serif'],
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'hero-gradient': 'linear-gradient(to top, #0A0E17 0%, rgba(10, 14, 23, 0.5) 50%, transparent 100%)',
                'row-gradient-left': 'linear-gradient(to right, #0A0E17 0%, transparent 100%)',
                'row-gradient-right': 'linear-gradient(to left, #0A0E17 0%, transparent 100%)',
            }
        },
    },
    plugins: [],
}
