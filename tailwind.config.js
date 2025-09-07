// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}', './store/**/*.{js,jsx,ts,tsx}'],
	theme: {
		extend: {
			colors: {
				primary: '#4F46E5',
				secondary: '#10B981',
				textdark: '#111827',
			},
		},
	},
	plugins: [],
};