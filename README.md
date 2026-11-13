# Desktop Pet Studio Official Site

This folder is a standalone, dependency-free static website for the public Desktop Pet Studio product pages and future Google OAuth verification.

## Local preview

Run the following from this folder:

```powershell
python -m http.server 4173
```

Then open `http://localhost:4173`.

## Before publishing

1. The public canonical URL is `https://www.desktoppetstudio.com/`. Do not add OAuth secrets, client configuration JSON, access tokens, or any private credentials to this repository.
2. Push `main`; the Pages workflow validates and deploys automatically. In the repository, set **Settings > Pages > Build and deployment > GitHub Actions** if GitHub has not already enabled it.
3. GitHub Issues is the initial public support route. Before Google OAuth verification, set a real support email in `site.config.js`. Keep `publicSiteUrl`, `customDomain`, `robots.txt`, canonical links, and `sitemap.xml` on the same canonical domain.
4. The GitHub Pages custom domain is `www.desktoppetstudio.com`; keep HTTPS enabled, then verify the registered root domain in Google Search Console.
5. Set the deployed homepage, privacy policy, terms, support email, and verified authorized domain in Google Cloud before submitting OAuth verification.

## Validation

```powershell
python scripts/validate_site.py
python scripts/validate_site.py --require-publish-config
python scripts/validate_site.py --require-oauth-config
```

The first command validates the site. The second is the GitHub Pages release gate. The final command is the stricter Google OAuth verification gate.

## Content sources

The shared header includes recommended tools after Support. Every public page also has a footer recommendation carousel with local site icons, descriptions in Traditional Chinese, Simplified Chinese, and English, and a three-second interval. Visitors can use the previous/next buttons or indicators; hovering, keyboard focus, background tabs, and reduced-motion preferences suspend automatic switching. No play/pause buttons or website-detection messages are shown.

The root `ads.txt` contains the Google publisher authorization record supplied by the site owner and is served at `https://www.desktoppetstudio.com/ads.txt`.

The copy describes the current local Google Calendar integration: optional read-only event sync through the system browser, local reminder creation, and a token protected on Windows with DPAPI. The site also documents custom character workflows and the workshop-compatible JSON manifest. Review the content against the released application before every public deployment.
