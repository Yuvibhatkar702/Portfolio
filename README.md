# Yuvraj Bhatkar · Public portfolio

This standalone publishing branch exports the Next.js UI from [the full application](https://github.com/Yuvibhatkar702/Portfolio/tree/c67129c11f8762eebdef3a736f69585f641b360b). Edit nextjs/src/data/defaultPortfolio.js here to update the published content. After reviewing changes, update the checkout ref in .github/workflows/pages.yml on main to the new commit SHA to publish. Do not merge this deployment snapshot into main.

From nextjs run `npm ci` followed by `npm run build`. GitHub Pages serves only out/ at https://yuvibhatkar702.github.io/Portfolio/. Contact uses the visitor's email app. The export includes the résumé and hero image. No database, inbox, dashboard, SMTP credentials or API routes are needed.

In Google Search Console verify the URL prefix https://yuvibhatkar702.github.io/Portfolio/ and submit https://yuvibhatkar702.github.io/Portfolio/sitemap.xml. Use URL Inspection on the homepage after publishing.
