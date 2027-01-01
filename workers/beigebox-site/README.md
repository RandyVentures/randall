# Beige Box landing page counts

Use Cloudflare Web Analytics for visits to /beigebox/ and this independent D1 report for page loads and outbound clicks. From this directory run

    wrangler d1 execute beigebox-funnel --remote --file=report.sql

The last 14 UTC dates include today. Missing rows mean no recorded events. For a click rate, divide total store clicks by page loads for the same source and dates. Repeats count. These are best-effort public counters, subject to blocking and automated requests. They cannot establish installs, purchases or unique people. The browser-controlled smart banner is outside these counts.

Use https://randyventures.com/beigebox/?utm_source=meta&utm_medium=paid_social&utm_campaign=beigebox_1994 for paid links. The meta_paid bucket requires a recognized source and paid medium. Other Meta tags, fbclid or Facebook and Instagram referrers go to meta, which can include untagged paid ads. Everything else goes to other. No raw query values, referrers, user identifiers or IPs are stored in D1. The reserved qa bucket is excluded.

Run node test.mjs on Node 22.13+ to test the SQL and request validation. The separate Worker uses only beigebox_web_counts in the existing funnel database. On first setup apply schema.sql with wrangler d1 execute beigebox-funnel --remote --file=schema.sql, then run wrangler deploy. Deploy site changes through GitHub Pages.
