# Yuvraj Bhatkar · Portfolio

[Public portfolio](https://yuvibhatkar702.github.io/Portfolio/) · [Send a message](https://docs.google.com/forms/d/e/1FAIpQLScsLGLp4AO07r4ODcWlFhq97EcbyDN7UK369iz-tgmweKn1eA/viewform)

## Live site

GitHub Pages serves the static Next.js export pinned in .github/workflows/pages.yml. Edit [the portfolio data](nextjs/src/data/defaultPortfolio.js) on main to rebuild. GitHub controls who can publish changes. The release contains no server API or dashboard. Visitors use the linked Google Form or direct email. Manage responses in Google Forms using the owner's Google account. Form submissions are separate from the MongoDB inbox.

## Optional full-stack deployment

The nextjs app and dashboard form a separate runtime. Deploy them on HTTPS origins under the same site, for example www.example.org and admin.example.org. Unrelated domains will not receive the Strict session cookie. For local development run npm ci and npm run dev in each folder on localhost ports 3000 and 3001. Do not mix localhost and 127.0.0.1.

1. Generate a random 32-byte base64url key in a trusted terminal using Node. Keep the first line in a password manager. Only the second line goes in ADMIN_KEY_SHA256 on the Next.js server.

```sh
node -e "const c=require('node:crypto'),k=c.randomBytes(32).toString('base64url');console.log(k);console.log(c.createHash('sha256').update(k).digest('hex'))"
```

2. Set MONGO_URI and NEXT_PUBLIC_DASHBOARD_URL (exact admin origin without trailing slash) on Next.js. Optional EMAIL_USER, EMAIL_PASS and TO_EMAIL enable owner notifications. Keep secrets outside Git and client variables.
3. Set VITE_API_URL and VITE_WEBSITE_URL to the Next.js origin on the dashboard. Build each app with npm run build. Serve the Vite dist folder and run npm start in nextjs.
4. Sign in with the original random key. Requests include credentials and a custom header. The server enforces the dashboard origin, validates the key digest and stores a hashed session identifier in MongoDB. Cookies are HttpOnly, SameSite Strict and Secure in production. Sessions expire in eight hours. Logout deletes the server record. Rotate the admin key digest to invalidate all existing sessions.
5. Run node --test nextjs/test/admin.test.mjs. Configure host rate limits on POST /api/session and POST /api/contact before opening traffic.

Public routes include portfolio and certificate reads and contact submission. Reading, changing or deleting messages and saving or resetting portfolio data require the owner session. The legacy website and server folders are separate from both deployments.
