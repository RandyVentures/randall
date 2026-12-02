# Beige Box website handoff

Local website worktree on branch `codex/beigebox-press`. The two pages use static Astro output, local media, system fonts and native video controls. All prices are US dollars.

## Built

- [x] `/beigebox/` — Six-machine boot loop and poster, US App Store badge, six illustrated machine sections, price and privacy strip, requirements, unlock and restore FAQ. Privacy, terms and support use the site's existing routes.
- [x] `/beigebox/press/` — Two descriptions, fact sheet, founder's note, and downloads for a 1024 × 1024 PNG icon, six original 2853 × 2007 PNG screenshots in a ZIP, and a 12-second silent H.264 MP4 (864 × 608, about 349 KB) used on the landing page.
- [x] Both pages include canonical URLs, Open Graph and Twitter card metadata, a locally hosted 1200 × 630 JPEG, and the smart app banner for 6829763311. The page respects reduced motion and has manual video controls.
- [x] `/beigebox/go/{tiktok,shorts,reddit,hn,press,newsletter}/` — Each route generates its own static page. On the existing GitHub Pages host these are immediate HTML redirects with a clickable fallback. Routes are excluded from the sitemap and carry noindex. Nothing records clicks on this site.

## Copy and channel destinations

- [x] Added a first-person founder’s note by the descriptions in the press kit.
- [x] Prepared six unpublished App Store Connect drafts with US promotional text. TikTok features Last Bell, Shorts the boot sequence, Reddit the family PC, Hacker News the BASIC prompt, press the six-machine collection, and newsletter a drawing made on Candy.
- [x] Stored the six Apple-issued URLs in `src/data/beigebox/channel-urls.json`. Each redirect uses the regular US listing while its custom page is a draft. After a page is approved and its artwork is confirmed live, set that channel’s `approved` to `true` and rebuild.
- [x] Required media supplied by the repository or captured from the release. No icon, screenshots, social card or video needs to be supplied. The gallery uses lightweight WebP derivatives. The press download retains original PNG dimensions.

## Local preview

From the website worktree:

```sh
cd /Users/randall/Developer/Src/Repos/BeigeBox/.worktrees/press-site
npm run dev -- --host 127.0.0.1 --port 4387
```

Open [the landing page](http://127.0.0.1:4387/beigebox/) and [press kit](http://127.0.0.1:4387/beigebox/press/). The prepared worktree has its dependencies installed. For a fresh checkout, run `npm ci` first. To check the production output locally, run `npm run build` then `npm run preview -- --host 127.0.0.1 --port 4388`.

## Review before publication

- [ ] Review founder copy and channel selections. In a browser, load each configured route with the final URL and confirm the intended custom product page artwork.
- [ ] If the app changes, refresh the displayed version, download size, unlock terms and restore instructions. For this draft, the US listing and lookup record showed version 1.1, 11.5 MB (11,467,776 bytes), 19 languages, release on Nov 25 and the Last Bell update on Nov 30, 2026. [US storefront](https://apps.apple.com/us/app/beige-box-tiny-retro-computer/id6829763311?platform=iphone) · [US lookup](https://itunes.apple.com/lookup?id=6829763311&country=us).
