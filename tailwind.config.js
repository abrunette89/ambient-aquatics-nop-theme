/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./Views/**/*.cshtml",
        "./src/**/*.{js,scss,css}",
        "../AmbientAquatics/Views/**/*.cshtml", // Also watch the compiled theme
    ],
    theme: {
        extend: {
        colors: {
            primary: "#007bff",
            secondary: "#6c757d",
            "aquatic-blue": "#0077be",
            "aquatic-teal": "#008b8b",
            "aquatic-green": "#20b2aa",
            accent: "#41ead4",
        },
        fontFamily: {
            sans: ["brandon-grotesque"],
            oxygen: ["Oxygen"],
            "oxygen-light": ["Oxygen-Light"],
            "oxygen-bold": ["Oxygen-Bold"],
            lobster: ["Lobster-Regular", "cursive"],
            brandon: ["brandon-grotesque"],
        },
        container: {
            center: true,
            padding: "1rem",
            screens: {
            sm: "640px",
            md: "768px",
            lg: "1024px",
            xl: "1280px",
            "2xl": "1536px",
            },
        },
        },
    },
    plugins: [
        require("@tailwindcss/typography"),
        require("@tailwindcss/forms"),
        require("@tailwindcss/aspect-ratio"),
    ],
};
