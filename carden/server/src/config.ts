import "dotenv/config";

const splitCsv = (value?: string) =>
  value
    ?.split(",")
    .map((item) => item.trim())
    .filter(Boolean) ?? [];

export const appConfig = {
  serverPort: Number(process.env.PORT ?? 3001),
  appBaseUrl: process.env.APP_BASE_URL ?? "http://localhost:5173",
  apiBaseUrl: process.env.API_BASE_URL ?? "http://localhost:3001",
  sessionSecret: process.env.SESSION_SECRET ?? "replace-me",
  google: {
    clientId: process.env.GOOGLE_CLIENT_ID ?? "",
    clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    callbackUrl:
      process.env.GOOGLE_CALLBACK_URL ??
      "http://localhost:3001/api/auth/google/callback",
    allowedEmails: splitCsv(process.env.GOOGLE_ALLOWED_EMAILS),
  },
  mapbox: {
    token: process.env.MAPBOX_TOKEN ?? "",
    geocodingToken: process.env.MAPBOX_GEOCODING_TOKEN ?? "",
  },
  databaseUrl:
    process.env.DATABASE_URL ??
    "postgres://postgres:postgres@localhost:5432/our_places",
};

export function isAllowedEmail(email: string) {
  return appConfig.google.allowedEmails.length === 0
    ? true
    : appConfig.google.allowedEmails.includes(email);
}
