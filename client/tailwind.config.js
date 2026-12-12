/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['"DM Sans"', 'sans-serif'],
                display: ['"Space Grotesk"', 'sans-serif'],
            },
            colors: {
                background: '#FAF8F5',
                primary: '#E97D35',
                glassBg: 'rgba(255, 255, 255, 0.8)',
                glassBorder: 'rgba(255, 255, 255, 0.5)',
                glassHover: 'rgba(255, 255, 255, 0.9)',
                muted: '#F3F4F6',
            },
            backgroundImage: {
                'glass-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.9), rgba(255,255,255,0.4))',
            },
            boxShadow: {
                'glass': '0 8px 32px rgba(0, 0, 0, 0.05)',
                'glow': '0 0 20px rgba(233, 125, 53, 0.15)',
            },
            backdropBlur: {
                'glass': '16px',
            }
        },
    },
    plugins: [],
}
