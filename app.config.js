const fs = require("fs");

const base = {
  name: "MagicAI",
  slug: "magicai",
  version: "1.0.0",
  orientation: "portrait",
  icon: "./assets/images/icon.png",
  scheme: "magicai",
  userInterfaceStyle: "automatic",
  newArchEnabled: true,
  ios: {
    supportsTablet: true,
    bundleIdentifier: "com.webbypage.magicai",
    infoPlist: {
      NSLocationWhenInUseUsageDescription:
        "Allow MagicAI to access your location for features provided by the web app.",
      NSMicrophoneUsageDescription:
        "Allow MagicAI to access your microphone for voice input features in the web app.",
      NSCameraUsageDescription:
        "Allow MagicAI to access your camera for video features in the web app.",
      NSAppTransportSecurity: {
        NSAllowsArbitraryLoadsInWebContent: false,
      },
    },
    buildNumber: "1",
  },
  android: {
    versionCode: 1,
    adaptiveIcon: {
      foregroundImage: "./assets/images/adaptive-icon.png",
      backgroundColor: "#0B5CFF",
    },
    edgeToEdgeEnabled: true,
    package: "com.webbypage.magicai",
    permissions: [
      "android.permission.ACCESS_COARSE_LOCATION",
      "android.permission.ACCESS_FINE_LOCATION",
      "android.permission.RECORD_AUDIO",
      "android.permission.MODIFY_AUDIO_SETTINGS",
      "android.permission.CAMERA",
      "android.permission.POST_NOTIFICATIONS",
    ],
  },
  web: {
    bundler: "metro",
    output: "static",
    favicon: "./assets/images/favicon.png",
  },
  plugins: [
    "expo-router",
    [
      "expo-splash-screen",
      {
        image: "./assets/images/splash-icon.png",
        imageWidth: 200,
        resizeMode: "contain",
        backgroundColor: "#0B5CFF",
      },
    ],
    "expo-font",
    "expo-web-browser",
    [
      "expo-notifications",
      {
        icon: "./assets/images/notification-icon.png",
        color: "#0B5CFF",
        defaultChannel: "default",
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
  },
  extra: {
    router: {},
  },
};

module.exports = () => {
  const projectId =
    process.env.EXPO_PUBLIC_EAS_PROJECT_ID ||
    process.env.EAS_PROJECT_ID ||
    "be4b2dba-b6f7-44b3-9a50-04697ebdb3c0";
  const googleServices =
    process.env.GOOGLE_SERVICES_JSON ||
    (fs.existsSync("./google-services.json") ? "./google-services.json" : null);

  const config = JSON.parse(JSON.stringify(base));
  config.extra = config.extra || {};
  config.extra.eas = { ...(config.extra.eas || {}), projectId };
  if (googleServices) {
    config.android = config.android || {};
    config.android.googleServicesFile = googleServices;
  }
  return config;
};
