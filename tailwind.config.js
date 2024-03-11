/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      backgroundImage: {
        "waitlist-bg": "url('/src/assets/Images/waitListBgImg2.jpg')",
        dashboardBlackBgImage:
          "url('/src/assets/svgs/credenceWalletBackgroundImage.svg')",
      },

      screens: {
        "2xl": { max: "1535px" },
        // => @media (max-width: 1535px) { ... }

        xl: { max: "1279px" },
        // => @media (max-width: 1279px) { ... }

        lg: { min: "1023px" },
        // => @media (max-width: 1023px) { ... }

        md: { min: "768px" },
        // => @media (min-width: 768px) { ... }

        sm: { max: "991px" },
        // => @media (max-width: 639px) { ... }

        sm768: { max: "768px" },
        // => @media (max-width: 768px) { ... }

        sm500: { max: "500px" },
        // => @media (max-width: 639px) { ... }

        sm935_and_md673: { max: "935px", min: "638px" },
        // => @media (max-width: 935px) and (min-width: 673px) { ... }

        sm825: { max: "825px" },

        sm320: { max: "320px" },
      },
      fontFamily: {
        inter: [
          "Inter",
          "system-ui",
          "Avenir",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
        Abyssinica: ["Abyssinica SIL"],
        Jakarta: ["Plus Jakarta Sans"],
        Aclonica: ["Aclonica"],
      },
    },
  },
  plugins: [],
};
