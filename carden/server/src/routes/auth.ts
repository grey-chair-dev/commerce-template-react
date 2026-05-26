import type { FastifyInstance } from "fastify";

import { appConfig, isAllowedEmail } from "../config";

const SESSION_COOKIE = "our_places_session";

type SessionPayload = {
  email: string;
};

function getSession(request: { cookies: Record<string, string | undefined> }) {
  const raw = request.cookies[SESSION_COOKIE];

  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as SessionPayload;
  } catch {
    return null;
  }
}

export async function registerAuthRoutes(app: FastifyInstance) {
  app.get("/api/me", async (request) => {
    const session = getSession(request);

    return {
      authenticated: Boolean(session?.email),
      email: session?.email ?? null,
      allowedEmails: appConfig.google.allowedEmails,
      oauthConfigured: Boolean(
        appConfig.google.clientId && appConfig.google.clientSecret,
      ),
    };
  });

  app.get("/api/auth/google/start", async () => ({
    enabled: Boolean(appConfig.google.clientId && appConfig.google.clientSecret),
    callbackUrl: appConfig.google.callbackUrl,
    message:
      "OAuth is scaffolded but not fully wired. Use the callback route with an allowlisted email during local development.",
  }));

  app.get<{ Querystring: { email?: string } }>(
    "/api/auth/google/callback",
    async (request, reply) => {
      const email = request.query.email;

      if (!email) {
        return reply.badRequest("Missing email query parameter");
      }

      if (!isAllowedEmail(email)) {
        return reply.forbidden("Email not allowed for this private app");
      }

      reply.setCookie(SESSION_COOKIE, JSON.stringify({ email }), {
        httpOnly: true,
        path: "/",
        sameSite: "lax",
        signed: false,
      });

      return {
        ok: true,
        email,
        message: "Scaffold login complete. Replace callback exchange with Google OAuth token handling.",
      };
    },
  );

  app.post("/api/auth/logout", async (_request, reply) => {
    reply.clearCookie(SESSION_COOKIE, { path: "/" });
    return { ok: true };
  });
}
