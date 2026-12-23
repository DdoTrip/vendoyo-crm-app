// app.config.js
module.exports = {
  expo: {
    name: "Vendoyo",
    slug: "vendoyo-app",
    version: "1.0.0",
    orientation: "portrait",
    userInterfaceStyle: "automatic",

    updates: {
      fallbackToCacheTimeout: 0,
    },
    assetBundlePatterns: ["**/*"],
    ios: {
      supportsTablet: true,
      bundleIdentifier: "com.example.app",
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        backgroundColor: "#36AAA7",
      },
      package: "com.example.app",
    },
    web: {
      favicon: "./assets/images/favicon.png",
    },
    extra: {
      // Configuración de entorno para desarrollo
      apiUrl: process.env.API_URL || "https://api.example.com",
      enableMocks: process.env.ENABLE_MOCKS === "true" || true,
    },
  },
};
