const { isIP } = require("node:net");
const staticExpo = require("./app.json").expo;
const profile = process.env.EAS_BUILD_PROFILE;
const isProduction = profile ? profile === "production" : process.env.NODE_ENV === "production";
const apiUrl = process.env.EXPO_PUBLIC_API_URL || (isProduction ? "" : staticExpo.extra?.apiUrl || "");

if (isProduction && !apiUrl) {
  throw new Error("EXPO_PUBLIC_API_URL must point to the production HVAC Pro Ref API before a production build.");
}

if (isProduction) {
  let parsed;
  try { parsed = new URL(apiUrl); } catch { throw new Error("Invalid production API URL."); }
  const host = parsed.hostname.toLowerCase().replace(/\.$/, "");
  if (isIP(host.replace(/^\[|\]$/g, "")) || !host.includes(".") || /\.(local|localhost|internal|test|invalid)$/.test(host) || parsed.search || parsed.hash || parsed.protocol !== "https:" || parsed.username || parsed.password || /preview|localhost|^127\.|^0\.0\.0\.0$|^\[::1\]$/.test(parsed.hostname.toLowerCase())) {
    throw new Error("Production API must use HTTPS and must not target a preview or local host.");
  }
}

module.exports = {
  expo: {
    ...staticExpo,
    extra: {
      ...staticExpo.extra,
      apiUrl,
    },
  },
};
