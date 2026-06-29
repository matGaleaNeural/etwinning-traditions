# Our World of Traditions — E-Twinning Project

A website documenting the **Our World of Traditions** E-Twinning project between schools in Malta 🇲🇹 and Greece 🇬🇷.

## Partner Schools

**Malta:**
- Patri Ġuże' Delia, St. Ignatius College, Siġġiewi Primary School (K2.6)
- San Ġorġ Preca College Dun Frans Camilleri Hamrun Primary School (K2.1)
- Kinder 2.1 Ms Joanne Micallef, Xgħajra Primary

**Greece:**
- 14th Kindergarten, Ptolemaida (Western Macedonia)
- 7th Kindergarten of Kalamata (Peloponnese)

## Tech Stack

- **Framework:** Astro (static output)
- **Hosting:** Cloudflare Pages
- **Fonts:** Fredoka One + Nunito (Google Fonts)

## Development

```bash
npm install
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

## Deployment

### Cloudflare Pages (Recommended)

Connect your GitHub repository to Cloudflare Pages:

1. Go to [Cloudflare Pages](https://pages.cloudflare.com/)
2. Create a new project → Connect to Git
3. Select this repository
4. Build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node.js version:** `20`

### GitHub Actions (CI/CD)

For automatic deployment via GitHub Actions, add these secrets to your repository:

- `CLOUDFLARE_API_TOKEN` — Your Cloudflare API token (with Pages permissions)
- `CLOUDFLARE_ACCOUNT_ID` — Your Cloudflare account ID

The workflow in `.github/workflows/deploy.yml` will automatically deploy on every push to `main`.
