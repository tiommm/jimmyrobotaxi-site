# Jimmy Robotaxi LLC — public website

Static HTML/CSS/JS company site for [jimmyrobotaxi.com](https://jimmyrobotaxi.com). English is the default language; a header toggle switches to Simplified Chinese.

Open `index.html` in a browser to review locally, or serve the folder:

```bash
python3 -m http.server 8080 --directory /workspace/jimmy_robotaxi/website
```

## Files to publish

- `index.html`, `styles.css`, `script.js`, `favicon.svg`
- `CNAME` — contains `jimmyrobotaxi.com` for GitHub Pages
- This README (optional on the live site)

Do not upload `homepage-desktop.png` or `homepage-mobile.png` (layout review screenshots). They are listed in `.gitignore`.

The contact address is `Jimmy@Jimmyrobotaxi.com` (`mailto:` only). The site does not collect passwords, payment details, or government ID.

## Publishing on GitHub Pages (planned)

Intended public repository: `https://github.com/tiommm/jimmyrobotaxi-site` (the GitHub account connected in Cursor is `tiommm`). Temporary URL after Pages is enabled: `https://tiommm.github.io/jimmyrobotaxi-site/`.

This draft is ready to push, but the repo has not been created yet. Cursor's GitHub tools can see the `tiommm` account and cannot create a repository or push files, and `gh` is not logged in on this machine. After `gh` is logged in as `tiommm` (or an empty public repo is created and its URL is shared), the site can be pushed and GitHub Pages can be enabled from the `main` branch, `/` root, with the custom domain `jimmyrobotaxi.com`.

GitHub's docs recommend setting the custom domain on the Pages site *before* changing DNS, so the domain is claimed on the repo first.

Do not treat this folder as a live site until Pages is on and DNS has been updated.

## DNS for jimmyrobotaxi.com (Squarespace Domains)

Sign in at [domains.squarespace.com](https://domains.squarespace.com) with the Google admin account `Jimmy@jimmyrobotaxi.com`. Do not change nameservers. Keep every Google Workspace mail record. Only replace the Squarespace website placeholder records for `@` and `www`.

Records verified against [GitHub's custom domain documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) (retrieved 30 November 2026):

**Add**

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `tiommm.github.io` |

**Remove only these conflicting Squarespace placeholders** (current public DNS as of this draft):

| Type | Host | Current value |
| --- | --- | --- |
| A | `@` | `198.49.23.144` |
| A | `@` | `198.49.23.145` |
| A | `@` | `198.185.159.144` |
| A | `@` | `198.185.159.145` |
| CNAME | `www` | `ext-sq.squarespace.com` |

**Keep (do not delete or edit)**

- MX `@` → `smtp.google.com` (priority 1)
- TXT `@` → `v=spf1 include:_spf.google.com ~all`
- TXT `google._domainkey` (existing Google Workspace DKIM)
- Any other Google Workspace MX/TXT/CNAME records that appear in the DNS panel

After DNS propagates, enable **Enforce HTTPS** in the repository's Settings → Pages. The certificate can take up to 24 hours to become available.
