# Portfolio rules (read before changing any page)

These rules keep every page consistent for readers. This folder starts with an underscore, so GitHub Pages does not publish it. Run `python3 _rules/check_rules.py` from the repo root before every upload. It must print "All rules passed".

## 1. Privacy and confidentiality
- Never add client names, client code, internal tool or system names, project codes, or employer-confidential detail. Use generic words ("job scheduler", "legacy-to-ERP migration").
- Banned words on any public page: ws10, S/4HANA, DNA (as a word), tidal, SAP. The checker greps for them.
- Visitor counting stores counts only. Never send names, IP addresses, query text or anything about a visitor to any service.
- Numbers on the site must match the resume and be true and measurable. No invented figures.

## 2. Reader experience on every new page
- One h1 per page, a skip link, a page title and description, a canonical link, and `lang="en"`.
- Plain, short sentences. Explain every abbreviation the first time it appears.
- Every image has alt text. Every button is a real `<button>`; every link goes somewhere.
- The page must work at phone width with no sideways scroll, and in light and dark themes.
- Text contrast must pass the accessibility check (0 axe violations).
- No layout jumps. Anything a script adds to a page (buttons, lists, series boxes) needs space reserved in CSS first, so the text below does not move. Check with a slow network, cold cache, at 390px and 1440px. Target: layout shift score under 0.05 on every page.

## 3. Read aloud
- Every page with prose gets the Listen button: load `/assets/listen.js` after `site.js`, put `data-listen-article` on the `<article>`, and add a `data-listen` button in the top bar. Copy `privacy.html` as the model.
- Exceptions (documented on purpose): the stats dashboard, the 404 page, the Community redirect page, and the blog list page. They have no prose worth reading aloud.
- Code blocks and tables are skipped by the reader (`data-listen-skip`).

## 4. Code blocks (one style everywhere)
- Use `<pre data-lang="sql"><code>...</code></pre>` inside `<main>`. `site.js` adds the standard header: three dots, language name, copy icon.
- Always set `data-lang` (sql, python, bash, yaml, json, scala, text).
- Editable code boxes (like the SQL demo) must carry the same header markup (`.code-head`) with the copy icon.
- Never paste secrets, real hostnames or real table names from client systems.

## 5. Interactive demos
- Nothing runs until the reader clicks. Loading a question or example must not run it. Show a hint ("Press Run query") and highlight the button.
- A click must give visible feedback: "Running...", then the result, with a short highlight.
- Read-only by design: SELECT only, one statement, capped rows. Nothing typed is sent anywhere.
- Say plainly what is synthetic or not yet run.

## 6. Security headers (meta CSP)
- No inline scripts except JSON-LD. No inline event handlers. Scripts and fonts come from this site only.
- The project page may add `'wasm-unsafe-eval'`. Blog posts may add giscus. Nothing else.

## 7. Writing style
- British spelling (Indian English): licence, generalised, recognised. Keep it the same on every page.
- Same title and dates everywhere: Senior Systems Engineer (Apr 2025 to present), Systems Engineer (Mar 2023 to Apr 2025), Trainee (Oct 2022 to Mar 2023).
- Skills lists show each skill once. Mark learning-level skills as "basics".

## 8. Before you upload
1. Run `python3 _rules/check_rules.py`.
2. Open the home page, one blog post and the project page on a phone-width window and check them.
3. Upload all files together, then hard-refresh the live site and re-check.
