import type { IncomingMessage, ServerResponse } from "node:http";

export default function handler(req: IncomingMessage, res: ServerResponse) {
  const clientId = process.env.OAUTH_CLIENT_ID;
  if (!clientId) {
    res.writeHead(500, { "Content-Type": "text/plain" });
    res.end("Missing OAUTH_CLIENT_ID environment variable");
    return;
  }

  const host = req.headers.host ?? "";
  const protocol = host.startsWith("localhost") ? "http" : "https";
  const redirectUri = `${protocol}://${host}/api/callback`;

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    scope: "repo,user",
  });

  res.writeHead(302, {
    Location: `https://github.com/login/oauth/authorize?${params.toString()}`,
  });
  res.end();
}
