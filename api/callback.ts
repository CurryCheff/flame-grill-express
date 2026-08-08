import type { IncomingMessage, ServerResponse } from "node:http";

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  const clientId = process.env.OAUTH_CLIENT_ID;
  const clientSecret = process.env.OAUTH_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    res.writeHead(500, { "Content-Type": "text/plain" });
    res.end("Missing OAUTH_CLIENT_ID or OAUTH_CLIENT_SECRET environment variable");
    return;
  }

  const host = req.headers.host ?? "localhost";
  const protocol = host.startsWith("localhost") ? "http" : "https";
  const url = new URL(req.url ?? "", `${protocol}://${host}`);
  const code = url.searchParams.get("code");

  if (!code) {
    res.writeHead(400, { "Content-Type": "text/plain" });
    res.end("Missing OAuth code");
    return;
  }

  const tokenResponse = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ client_id: clientId, client_secret: clientSecret, code }),
  });

  const data = (await tokenResponse.json()) as {
    access_token?: string;
    error?: string;
    error_description?: string;
  };

  if (!data.access_token) {
    res.writeHead(400, { "Content-Type": "text/plain" });
    res.end(`GitHub OAuth error: ${data.error_description ?? data.error ?? "unknown error"}`);
    return;
  }

  const payload = JSON.stringify({ token: data.access_token, provider: "github" }).replace(
    /'/g,
    "\\'",
  );

  const html = `<!doctype html>
<html>
  <body>
    <script>
      (function () {
        function receiveMessage(e) {
          window.opener.postMessage(
            'authorization:github:success:${payload}',
            e.origin
          );
          window.removeEventListener("message", receiveMessage, false);
        }
        window.addEventListener("message", receiveMessage, false);
        window.opener.postMessage("authorizing:github", "*");
      })();
    </script>
  </body>
</html>`;

  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(html);
}
