import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const defaultConfig = {
  plugins: [react()],
};

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  if (command === "serve") {
    const isDev = mode === "development";
    return {
      ...defaultConfig,
      server: {
        proxy: {
          "/api": {
            target: isDev && "https://credence-payment-z980.onrender.com",
            changeOrigin: isDev,
            secure: !isDev,
            rewrite: (path) => path.replace(/^\/api/, "/api"),
          },
        },
      },
    };
  } else {
    return defaultConfig;
  }
});
