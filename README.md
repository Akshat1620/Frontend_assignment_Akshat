# SoftDef Product Listing

Responsive product listing page built with **Next.js** and **Tailwind CSS**.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open http://localhost:3000

## Build

```bash
npm run build
```

## GitHub and deployment

1. Create a new GitHub repository.
2. Add the remote URL and push:
   ```bash
git remote add origin https://github.com/<your-username>/<repo-name>.git
git branch -M main
git push -u origin main
```
3. Deploy on Vercel:
   - Sign in at https://vercel.com
   - Import the GitHub repo
   - Use the default Next.js settings
   - Deploy the site

## Project structure

- `app/` — Next.js app directory
- `components/` — reusable UI components
- `app/page.js` — main landing page
- `app/globals.css` — global Tailwind styles
