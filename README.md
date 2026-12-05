# Clearletter

Inbox subscription manager UI with an explicit preview mode and Supabase integration boundary.

## Local development

```sh
npm install
cp .env.example .env.local
npm run dev
```

Without Supabase variables the app remains in preview mode. The browser app reads `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUB_KEY` at build time; Vite is configured to expose `SUPABASE_URL` and `SUPABASE_PUB_KEY` using the `SUPABASE_` prefix. Configure them in Vercel for the deployment environments and redeploy after changes. OAuth sign-in entry points are provided for Google and Microsoft through Supabase Auth. To enable Yahoo sign-in, create a Yahoo Developer Network application, then add a Supabase Custom OAuth provider with identifier `custom:yahoo`, Yahoo authorization/token/userinfo endpoints, and the Yahoo client credentials. Use the callback URL shown in Supabase as the Yahoo app callback. Set `VITE_SUPABASE_YAHOO_PROVIDER` if you choose a different `custom:` identifier. Add the app callback URL to Supabase's redirect allowlist. Yahoo sign-in connects an identity only; mailbox scanning and unsubscribe execution remain unavailable until server-side token storage and Yahoo Mail API integration are implemented.

## Production readiness status

This repository is a production foundation, not yet authorized to access or modify mailboxes. The UI never claims demo unsubscribe requests were sent. The Edge Function requires a signed-in user and returns `PROVIDER_NOT_CONFIGURED` until provider access is implemented. Google requests only the Gmail metadata scope, which permits reading headers and labels without message bodies; Google classifies it as a restricted scope, so public use requires OAuth verification and may require a security assessment if Gmail data is stored or transmitted server-side. The app does not request `gmail.modify`. Yahoo and other providers need separate OAuth/API support. The Yahoo button starts Supabase Custom OAuth sign-in when configured; this authenticates an identity only and does not access mail. Never use mailbox passwords or IMAP passwords.

Before enabling live service: configure Supabase Auth, persistent encrypted provider-token storage and rotation, implement least-privilege message/header scanning, detect List-Unsubscribe headers and RFC 8058 one-click endpoints, add per-sender user confirmation and idempotent jobs, provider rate limits/retries/audit records, account deletion/token revocation, privacy terms, security review, and provider OAuth verification. Never fetch or follow arbitrary unsubscribe URLs from email bodies; validate host and redirect behavior against SSRF.
