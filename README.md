# WES India

A fresh Next.js foundation for the Wazir Education Society (WES India) public website and separate administrator system.

## Technology
- Next.js App Router
- React and JavaScript
- Tailwind CSS and custom CSS
- MongoDB and Mongoose
- JWT and bcrypt authentication dependencies
- Zod input validation
- Nodemailer and Cloudinary environment placeholders

## Run locally
```powershell
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. MongoDB is optional for local startup.

## Structure
- `src/app`: App Router public pages, admin pages and API routes
- `src/components/public`: reusable public components
- `src/components/admin`: administrator shell and controls
- `src/lib`: database, authentication and API helpers
- `src/models`: Mongoose data models
- `docs/content-extraction`: source records for original published pages and posts
- `public`: static assets

## Public routes
- `/` preserves the approved homepage implementation.
- Published page and post URLs are rendered from the existing extraction records: 53 pages and 500 articles.
- `/blog` and `/blog/page/[page]` provide the article archive; `/category/[...slug]` provides the 13 extracted category archives.
- The Events record has no extracted body. Its route explicitly requests manual review rather than substituting invented content.
- Legacy URLs redirect to canonical source pages where a verified destination exists; unknown routes return 404.

## Admin routes
- `/admin/login`
- `/admin`
- `/admin/homepage`
- `/admin/pages`
- `/admin/projects`
- `/admin/programmes`
- `/admin/news`
- `/admin/gallery`
- `/admin/enquiries`
- `/admin/volunteers`
- `/admin/media`
- `/admin/settings`

## Environment
Copy `.env.example` to `.env.local` and supply credentials only when integrations are ready. The application does not require a live MongoDB connection.

## Reference documents
- `DESIGN-SYSTEM.md`: WES Lux homepage design implementation
- `CONTENT-MISSING.md`: publicly identified content and assets still needed
