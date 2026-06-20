# Authentication

## Provider: Clerk (only)

All authentication in this app is handled exclusively by **Clerk**. Do not implement or use any other auth method (NextAuth, custom sessions, JWT, etc.).

## Rules

- **Protected routes**: `/dashboard` requires the user to be signed in. Use Clerk's `auth()` or middleware to enforce this — redirect unauthenticated users to sign-in.
- **Authenticated redirect**: If a signed-in user visits the homepage (`/`), redirect them to `/dashboard`.
- **Sign in / Sign up**: Always launch Clerk's `<SignIn>` and `<SignUp>` components as a **modal** — never navigate to a dedicated sign-in/sign-up page.

## Implementation Notes

- Use `clerkMiddleware` (or `authMiddleware`) in `middleware.ts` to protect `/dashboard` and handle the homepage redirect.
- Use `<SignInButton mode="modal">` and `<SignUpButton mode="modal">` for triggering auth UI.
- Never roll custom credential flows, OAuth integrations, or session logic outside of Clerk.
