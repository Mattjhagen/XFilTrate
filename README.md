# Clearletter

Inbox subscription manager UI with an explicit preview mode and Supabase integration boundary.

## Local development

```sh
npm install
cp .env.example .env.local
npm run dev
```

Without Supabase variables the app remains in preview mode. OAuth sign-in entry points are provided for Google and Microsoft through Supabase Auth. Yahoo is listed as a connector, but remains disabled with a clear setup notice until its OAuth client is configured. Add each provider callback URL to its redirect allowlist. Yahoo setup requires a Yahoo Developer Network application and a supported OAuth broker/custom-provider configuration; mailbox scanning and unsubscribe execution remain unavailable until the server-side Yahoo token exchange and API integration are implemented.

## Production readiness status

This repository is a production foundation, not yet authorized to access or modify mailboxes. The UI never claims demo unsubscribe requests were sent. The Edge Function requires a signed-in user and returns `PROVIDER_NOT_CONFIGURED` until provider access is implemented. Gmail read/modify scopes require Google OAuth verification for broad public use. Yahoo and other providers need separate OAuth/API support. The Yahoo button is a setup placeholder and does not authenticate or access mail yet. Never use mailbox passwords or IMAP passwords.

Before enabling live service: configure Supabase Auth, persistent encrypted provider-token storage and rotation, implement least-privilege message/header scanning, detect List-Unsubscribe headers and RFC 8058 one-click endpoints, add per-sender user confirmation and idempotent jobs, provider rate limits/retries/audit records, account deletion/token revocation, privacy terms, security review, and provider OAuth verification. Never fetch or follow arbitrary unsubscribe URLs from email bodies; validate host and redirect behavior against SSRF.
