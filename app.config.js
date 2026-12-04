const fs = require("fs");
const base = require("./app.json").expo;

module.exports = () => {
  const config = JSON.parse(JSON.stringify(base));

  const projectId = process.env.EXPO_PUBLIC_EAS_PROJECT_ID || process.env.EAS_PROJECT_ID;
  if (projectId) {
    config.extra = config.extra || {};
    config.extra.eas = { ...(config.extra.eas || {}), projectId };
  }

  const googleServices =
    process.env.GOOGLE_SERVICES_JSON ||
    (fs.existsSync("./google-services.json") ? "./google-services.json" : null);
  if (googleServices) {
    config.android = config.android || {};
    config.android.googleServicesFile = googleServices;
  }

  return config;
};
