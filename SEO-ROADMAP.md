# Portfolio SEO & AI Search Visibility Roadmap

> **Project:** `portfolio-sanity`  
> **Stack:** Next.js App Router, TypeScript, Sanity CMS, Vercel  
> **Current production URL recorded in this plan:** `https://portfolio-sanity-beta.vercel.app`  
> **Last updated:** 2026-12-03

This file is the working checklist for improving the portfolio's technical SEO, content quality, search visibility, performance, and AI-search discoverability.

**How we will use this file:** work through the phases in order, one task at a time. Mark a checkbox (`[x]`) only after the change is deployed and its acceptance criteria have been checked. Writing code or seeing a successful local build alone does not count as complete.

---

## Working rules

- [ ] Confirm the permanent production domain before finalizing canonical URLs, sitemap URLs, `robots.txt`, and structured data. Replace the Vercel URL above if a custom domain becomes the primary domain.
- [ ] Keep this checklist in the repository and update it as tasks are verified.
- [ ] For each task, record the verification date and any relevant issue or result in the **Verification notes** section at the end of this file.
- [ ] Do not add keywords unnaturally, create fake reviews, buy links, or publish thin pages just to target search terms.
- [ ] Do not add an SEO dependency unless the existing Next.js features or a small utility cannot solve the requirement.
- [ ] Do not expose Sanity drafts, API tokens, private data, or unpublished project content in public metadata, sitemaps, or structured data.
- [ ] Treat crawler access as permission to crawl, not a guarantee of indexing or AI recommendations. `robots.txt` is not an access-control or security mechanism.
- [ ] Preserve accessibility, privacy, performance, and maintainable code while making SEO changes.

## Status legend

- `[ ]` Not yet verified as complete.
- `[x]` Implemented, deployed, and verified against the live site or the relevant official testing tool.
- A task can be partially implemented and still remain unchecked until its acceptance criteria pass.

## Progress summary

Update these totals manually as checkboxes are completed.

| Phase | Status | Completed / Total |
|---|---|---:|
| 0. Baseline and domain | In progress | 0 / 5 |
| 1. Metadata and search appearance | In progress | 0 / 10 |
| 2. Technical SEO, crawling and indexing | In progress | 0 / 12 |
| 3. On-page content SEO | Not started | 0 / 12 |
| 4. Structured data | Not started | 0 / 7 |
| 5. Sanity and dynamic page SEO | Not started | 0 / 10 |
| 6. Performance and Core Web Vitals | Not started | 0 / 10 |
| 7. Accessibility and mobile experience | Not started | 0 / 8 |
| 8. AI-search discoverability (GEO) | Not started | 0 / 8 |
| 9. Analytics, monitoring and authority | Not started | 0 / 10 |
| **Total** | **In progress** | **0 / 92** |

> The progress totals above are an initial tracker, not an SEO score. Update the counts when you tick tasks. Some tasks may be marked not applicable after we inspect the actual routes and features.

---

# Phase 0 — Baseline and domain

**Goal:** establish the canonical production URL and capture the current state before changing more files.

- [ ] **0.1 Confirm the primary domain.** Decide whether `portfolio-sanity-beta.vercel.app` is permanent or whether a custom domain will be used.
  - **Verify:** the chosen URL is the one intended to appear in Google, Bing, social previews, canonical tags, sitemap entries, and structured data.
- [ ] **0.2 Confirm the production deployment.** Identify the Vercel production deployment and make sure it serves the current `main` branch.
  - **Verify:** the live site shows the latest intended version and HTTPS works.
- [ ] **0.3 Inventory all public routes.** List the homepage, static pages, project-detail routes, and any other pages intended for search indexing.
  - **Verify:** the route list is based on the actual Next.js app and published Sanity content, not assumptions.
- [ ] **0.4 Identify pages that should not be indexed.** Review Studio, preview, admin, test, thank-you, or utility routes if they exist.
  - **Verify:** each route has a documented indexing decision; sensitive routes are protected separately and not merely hidden with `robots.txt`.
- [ ] **0.5 Record a baseline.** Capture current Search Console status, indexed URLs, PageSpeed results, and existing SEO errors.
  - **Verify:** save screenshots or notes before implementation so later changes can be compared.

# Phase 1 — Metadata and search appearance

**Goal:** give each indexable page a clear, accurate title, description, canonical URL, and share preview.

- [ ] **1.1 Review the homepage title.** Keep it concise, distinctive, and aligned with the actual services and professional identity.
  - **Current note:** title changes have been reported as made; inspect the live rendered HTML before checking this item.
  - **Verify:** the production page has one meaningful `<title>` and it is not a generic default.
- [ ] **1.2 Review the homepage meta description.** Write an accurate, useful summary rather than a list of keywords.
  - **Current note:** description changes have been reported as made; inspect the live rendered HTML before checking this item.
  - **Verify:** the production page has a unique, relevant meta description.
- [ ] **1.3 Verify Google Search Console ownership.** The Google verification meta tag has been added according to the user; confirm Google reports the property as verified.
  - **Verify:** Search Console shows ownership as verified. Keep the token private where appropriate and do not remove it while it is the chosen verification method.
- [ ] **1.4 Audit Open Graph metadata.** Check `og:title`, `og:description`, `og:url`, `og:type`, and `og:image`.
  - **Verify:** share the live URL in an Open Graph preview/debugging tool and confirm the correct image, title, and description are returned.
- [ ] **1.5 Audit the Open Graph image.** Confirm the image is accessible, correctly sized, relevant, and not a placeholder.
  - **Verify:** the live `og:image` URL returns an image successfully and displays correctly in a preview tool.
- [ ] **1.6 Add or verify Twitter/X card metadata.** Use an appropriate large-image card when a suitable preview image is available.
  - **Verify:** the rendered page includes valid card metadata and the image URL is publicly accessible.
- [ ] **1.7 Configure `metadataBase`.** Set the correct permanent production origin in the root metadata export.
  - **Verify:** relative metadata image and canonical URLs resolve to the correct production domain.
- [ ] **1.8 Add canonical URLs.** Ensure each indexable page declares its own preferred absolute URL.
  - **Verify:** canonical URLs use HTTPS, the primary domain, the intended path, and consistent trailing-slash rules.
- [ ] **1.9 Audit favicon and app icons.** Check favicon, Apple touch icon, and any configured manifest icons.
  - **Verify:** icon requests succeed and the correct branding appears in browser tabs and supported device surfaces.
- [ ] **1.10 Remove duplicate or conflicting metadata.** Check layouts, templates, and pages for duplicated titles, descriptions, canonicals, or conflicting Open Graph values.
  - **Verify:** each page has one clear effective value for each important metadata field.

# Phase 2 — Technical SEO, crawling and indexing

**Goal:** make intended pages discoverable and make indexing problems easy to detect.

- [ ] **2.1 Create or review `app/sitemap.ts`.** Generate the sitemap with Next.js App Router's metadata route.
  - **Verify:** `https://YOUR-PRIMARY-DOMAIN/sitemap.xml` returns valid XML with absolute production URLs.
- [ ] **2.2 Include all intended public routes in the sitemap.** Add static pages and published project pages; exclude drafts, previews, redirects, and noindex pages.
  - **Verify:** every sitemap URL is canonical, returns a successful response, and is intended for indexing.
- [ ] **2.3 Add accurate `lastModified` values.** Use real content update dates where available; do not change dates just to make pages look fresh.
  - **Verify:** timestamps reflect meaningful page/content updates.
- [ ] **2.4 Create or review `app/robots.ts`.** Set crawl rules deliberately and publish the sitemap location.
  - **Verify:** `https://YOUR-PRIMARY-DOMAIN/robots.txt` returns the intended rules and sitemap URL.
- [ ] **2.5 Check Googlebot and Bingbot access.** Confirm important public pages and assets are not accidentally blocked.
  - **Verify:** use Search Console URL Inspection and Bing Webmaster diagnostics where available.
- [ ] **2.6 Decide AI crawler access policies.** Review official policies for search crawlers, user-fetch crawlers, and model-training crawlers separately. Do not copy an unverified list of bot names.
  - **Verify:** document which crawlers are allowed or disallowed and why. Remember that crawler access does not guarantee citation or recommendation.
- [ ] **2.7 Test important URLs in Google Search Console.** Inspect the homepage and representative project pages.
  - **Verify:** URL Inspection reports the intended canonical and no avoidable crawl/indexing issue.
- [ ] **2.8 Submit the sitemap in Google Search Console.** Submit the sitemap path after the live endpoint is valid.
  - **Verify:** Search Console lists the sitemap and reports that it was fetched successfully; investigate any discovered errors.
- [ ] **2.9 Set up Bing Webmaster Tools.** Verify the site and submit the sitemap.
  - **Verify:** Bing Webmaster Tools accepts the property and sitemap.
- [ ] **2.10 Review HTTP status codes and redirects.** Check public routes, trailing-slash behaviour, HTTP-to-HTTPS, and any old URLs.
  - **Verify:** canonical pages return `200`; permanent moves use appropriate `301`/`308` redirects; there are no redirect loops.
- [ ] **2.11 Check 404s and broken internal links.** Find links to missing routes, deleted projects, and missing assets.
  - **Verify:** internal links point to valid destinations and removed pages have an intentional response or redirect.
- [ ] **2.12 Audit index/noindex and duplicate URLs.** Review robots meta tags, `X-Robots-Tag`, query-string URLs, preview routes, and duplicate content.
  - **Verify:** intended pages are indexable; pages intentionally excluded are consistently marked and omitted from the sitemap.

# Phase 3 — On-page content SEO

**Goal:** make the content useful to visitors and clearly understandable to search engines.

- [ ] **3.1 Identify realistic search topics.** Research phrases relevant to the services, skills, location, and work actually represented on the site.
  - **Verify:** maintain a small keyword-to-page map; avoid targeting unrelated or unsupported claims.
- [ ] **3.2 Improve the homepage's primary message.** Clearly state what the portfolio offers and who it serves.
  - **Verify:** a visitor can understand the professional focus without relying only on animation or visual context.
- [ ] **3.3 Audit heading hierarchy.** Use one clear primary page heading and logical nested section headings.
  - **Verify:** headings describe the content that follows and are not used only for visual styling.
- [ ] **3.4 Improve the About section.** Add a concise, factual professional introduction, relevant experience, and areas of focus.
  - **Verify:** all claims are accurate and consistent with the resume and public profiles.
- [ ] **3.5 Improve the Skills section.** Explain how core skills are used rather than publishing a disconnected keyword list.
  - **Verify:** each skill shown is supported by actual work or experience.
- [ ] **3.6 Improve the Experience section.** Present role, employer, dates, responsibilities, and measurable outcomes where supportable.
  - **Verify:** dates and metrics are accurate, clear, and consistent across the site.
- [ ] **3.7 Improve project descriptions.** Explain the problem, solution, role, stack, key features, and outcome for each substantial project.
  - **Verify:** project content is specific and useful; avoid duplicated generic descriptions.
- [ ] **3.8 Add useful case studies where appropriate.** Prioritize a few strong projects over many thin pages.
  - **Verify:** each case study contains original details, relevant screenshots, implementation decisions, and a clear outcome.
- [ ] **3.9 Improve internal linking.** Link related projects, skills, experience, and contact information where it helps navigation.
  - **Verify:** links use descriptive anchor text and do not create circular or irrelevant link patterns.
- [ ] **3.10 Audit images and alternative text.** Give informative images meaningful alt text; use empty alt text for purely decorative images.
  - **Verify:** alt text describes the image's purpose, not a string of keywords.
- [ ] **3.11 Review page copy for clarity and originality.** Remove filler, vague claims, spelling errors, and duplicated text.
  - **Verify:** content reads naturally and provides information that is genuinely useful to a prospective client or employer.
- [ ] **3.12 Add useful contact and conversion information.** Make it clear how a visitor can contact you and what kind of work you accept.
  - **Verify:** contact links work and do not expose private information unintentionally.

# Phase 4 — Structured data (Schema.org / JSON-LD)

**Goal:** describe the real person, website, and portfolio work using valid structured data.

- [ ] **4.1 Add `Person` structured data.** Include only accurate, public professional details.
  - **Verify:** name, URL, image, job title, and profile links match visible website content.
- [ ] **4.2 Add `WebSite` structured data.** Describe the official website and its canonical URL.
  - **Verify:** structured data uses the primary domain and does not claim unsupported search functionality.
- [ ] **4.3 Evaluate `ProfilePage` for the main profile page.** Use it only if the page genuinely represents the person or organization as a profile.
  - **Verify:** the page and JSON-LD meet the relevant Schema.org and Google documentation requirements.
- [ ] **4.4 Add suitable project structured data.** Evaluate `CreativeWork` or a more specific type only where it accurately represents the project.
  - **Verify:** structured data describes visible page content and does not imply Google rich-result eligibility where none exists.
- [ ] **4.5 Add `sameAs` profile links.** Link genuine professional profiles such as GitHub and LinkedIn.
  - **Verify:** each URL belongs to the same person/entity and is accessible.
- [ ] **4.6 Avoid unsupported or misleading schema.** Do not add fake ratings, reviews, awards, employer details, services, or credentials.
  - **Verify:** every property is supported by visible content or a trustworthy source.
- [ ] **4.7 Validate structured data.** Run the appropriate Google Rich Results Test and Schema.org Validator checks.
  - **Verify:** fix errors and review warnings; save the validation result for the deployed page.

# Phase 5 — Sanity CMS and dynamic page SEO

**Goal:** make every published Sanity project page independently useful and indexable.

- [ ] **5.1 Audit Sanity project schema.** Review fields for title, slug, summary, description, image, image alt, date, category, and SEO overrides where needed.
  - **Verify:** required fields and fallback behaviour are documented and validated.
- [ ] **5.2 Generate dynamic project titles.** Use project-specific titles with a consistent site-name pattern.
  - **Verify:** two different project pages do not accidentally share the same title.
- [ ] **5.3 Generate dynamic project descriptions.** Prefer a human-written SEO summary and fall back to a sensible excerpt when absent.
  - **Verify:** descriptions are accurate, unique where possible, and not empty or excessively repetitive.
- [ ] **5.4 Generate canonical URLs for project pages.** Build absolute URLs from the primary site origin and validated slug.
  - **Verify:** canonical URL matches the live project URL exactly.
- [ ] **5.5 Generate project Open Graph metadata.** Use the project's image when suitable and a safe site-wide fallback otherwise.
  - **Verify:** image URLs are public, valid, and optimized for social previews.
- [ ] **5.6 Add published projects to the sitemap dynamically.** Query published content only.
  - **Verify:** newly published projects appear after the intended revalidation/deployment behaviour; drafts never appear.
- [ ] **5.7 Use real content update dates.** Map Sanity update/publish information appropriately to sitemap `lastModified`.
  - **Verify:** dates are not fabricated or reset on every request without a content change.
- [ ] **5.8 Handle missing or malformed Sanity data.** Ensure missing title, slug, image, or description does not crash metadata or sitemap generation.
  - **Verify:** invalid records are excluded safely or use documented fallbacks; the page handles missing content gracefully.
- [ ] **5.9 Exclude drafts and preview content.** Review queries, preview mode, and any draft-token usage.
  - **Verify:** public production responses, metadata, and sitemap never leak drafts or secrets.
- [ ] **5.10 Test dynamic SEO end to end.** Publish a test project and inspect its page source, canonical, social metadata, JSON-LD if applicable, and sitemap entry.
  - **Verify:** the test passes on the deployed production site, then remove the test content if it was temporary.

# Phase 6 — Performance and Core Web Vitals

**Goal:** make the portfolio fast and stable on real devices, not merely optimize a lab score.

- [ ] **6.1 Measure baseline Core Web Vitals.** Capture available field data and lab measurements for important routes.
  - **Verify:** record LCP, INP, and CLS where data is available; distinguish field data from Lighthouse lab data.
- [ ] **6.2 Optimize the main LCP element.** Identify the actual largest-contentful element on the homepage and improve its loading priority and size.
  - **Verify:** compare measurements before and after; do not preload assets that are not likely to be LCP.
- [ ] **6.3 Optimize images.** Use Next.js image optimization where appropriate, responsive sizing, correct dimensions, and modern formats.
  - **Verify:** images are not unnecessarily oversized and layout space is reserved to reduce shifts.
- [ ] **6.4 Audit lazy loading.** Lazy-load below-the-fold media and components, but do not lazy-load the critical above-the-fold/LCP image.
  - **Verify:** initial load is lighter without delaying important content.
- [ ] **6.5 Optimize fonts.** Use `next/font` where appropriate and limit font families/weights.
  - **Verify:** fonts load without avoidable external requests or major layout shifts.
- [ ] **6.6 Reduce unnecessary client-side JavaScript.** Prefer Server Components where interactivity is not needed and limit large client bundles.
  - **Verify:** client components and dependencies have a clear reason to exist.
- [ ] **6.7 Review code splitting and third-party scripts.** Defer non-critical code and remove scripts that do not provide enough value.
  - **Verify:** no avoidable blocking scripts or large unused bundles remain on key routes.
- [ ] **6.8 Optimize animation and scrolling effects.** Check Motion/Framer Motion, Lenis, sticky sections, and custom cursor behaviour.
  - **Verify:** animations do not block interaction, cause layout shifts, or make mobile scrolling unreliable.
- [ ] **6.9 Check caching and server response behaviour.** Review Sanity fetching, image delivery, and caching/revalidation strategy.
  - **Verify:** content freshness is balanced with response performance and no private data is cached publicly.
- [ ] **6.10 Run and record performance tests.** Test homepage and representative project pages with PageSpeed Insights and Lighthouse.
  - **Verify:** address high-impact issues and record the deployed results; do not treat one score as a guarantee of ranking.

# Phase 7 — Accessibility and mobile experience

**Goal:** make content usable for people and robust across screen sizes and input methods.

- [ ] **7.1 Test responsive layouts.** Check mobile, tablet, laptop, and wide desktop breakpoints.
  - **Verify:** no horizontal overflow, clipped content, or unusable layouts.
- [ ] **7.2 Test keyboard navigation.** Navigate menus, buttons, links, carousels, forms, and dialogs without a mouse.
  - **Verify:** focus is visible and follows a sensible order.
- [ ] **7.3 Check semantic HTML and landmarks.** Use appropriate `main`, `nav`, `header`, `footer`, headings, buttons, and links.
  - **Verify:** controls use the correct element for their action and page structure is understandable.
- [ ] **7.4 Check accessible names and form errors.** Make fields, controls, and validation messages understandable to assistive technology.
  - **Verify:** each control has a programmatic label and errors are associated with the relevant field.
- [ ] **7.5 Check colour contrast and non-colour cues.** Ensure text and interactive states remain perceivable.
  - **Verify:** contrast meets applicable WCAG guidance and meaning is not conveyed by colour alone.
- [ ] **7.6 Respect reduced-motion preferences.** Review page transitions, scroll effects, parallax, and hover animations.
  - **Verify:** reduced-motion settings remove or reduce non-essential motion.
- [ ] **7.7 Audit image alternatives and decorative media.** Make sure assistive technology is not forced to read decorative content.
  - **Verify:** informative images have meaningful alternatives and decorative images are appropriately ignored.
- [ ] **7.8 Run an accessibility audit and manual review.** Use automated checks as a supplement to keyboard and screen-reader testing.
  - **Verify:** resolve serious issues and document any known limitations.

# Phase 8 — AI-search discoverability (GEO)

**Goal:** make accurate, public information about the portfolio understandable and retrievable by AI-powered search systems.

- [ ] **8.1 Review official AI crawler documentation.** Check current documentation for OpenAI, Anthropic, Perplexity, Google, and Microsoft/Bing before changing crawler rules.
  - **Verify:** use each provider's current names and stated purposes; do not rely on copied third-party crawler lists.
- [ ] **8.2 Set an intentional crawler policy.** Separate search indexing crawlers, user-requested fetch crawlers, and training crawlers where providers distinguish them.
  - **Verify:** `robots.txt` matches the chosen policy and does not accidentally block Googlebot/Bingbot or important assets.
- [ ] **8.3 Review public content clarity.** Make professional identity, skills, experience, location, services, and project details explicit and consistent.
  - **Verify:** statements are factual, visible to visitors, and supported by the portfolio.
- [ ] **8.4 Publish substantive project case studies.** Explain real problems, decisions, implementation, technologies, and outcomes.
  - **Verify:** content provides original information rather than generic AI-generated filler.
- [ ] **8.5 Keep entity/profile information consistent.** Align the website with genuine GitHub, LinkedIn, and other professional profile information.
  - **Verify:** names, role descriptions, links, and factual experience details do not conflict.
- [ ] **8.6 Check whether `llms.txt` is useful.** Consider it only as an optional experiment if a clear maintenance benefit exists; do not treat it as a required ranking or indexing feature.
  - **Verify:** no time is spent on it before core crawlability, content, and indexing are correct.
- [ ] **8.7 Do not add AI-specific markup without a documented purpose.** Use standard structured data only when it accurately describes visible content.
  - **Verify:** no invented schema types, hidden keyword blocks, or unsupported claims are added.
- [ ] **8.8 Monitor AI referral and citation signals where measurable.** Look for visits from AI services and manually check relevant searches periodically.
  - **Verify:** record observations as directional evidence, not guaranteed ranking or a complete measure of AI visibility.

# Phase 9 — Analytics, monitoring and authority

**Goal:** measure search performance over time and build genuine external credibility.

- [ ] **9.1 Set up Google Search Console monitoring.** Review Performance, Pages/Indexing, Sitemaps, Core Web Vitals, and manual/security reports.
  - **Verify:** the correct production property is selected and issues are reviewed on a recurring basis.
- [ ] **9.2 Set up Bing Webmaster Tools.** Monitor crawling, indexing, search performance, and sitemap status.
  - **Verify:** the production property is verified and reports are accessible.
- [ ] **9.3 Decide whether Google Analytics 4 is needed.** Add analytics only with appropriate privacy, consent, and data-retention decisions.
  - **Verify:** important events work and unnecessary personal data is not collected.
- [ ] **9.4 Define useful conversion events.** Examples may include contact form submission, email click, and project/demo link click.
  - **Verify:** events measure meaningful actions and do not double-count.
- [ ] **9.5 Review search queries and pages.** Use Search Console data to identify relevant impressions, clicks, CTR, and pages needing improvement.
  - **Verify:** changes are based on actual data and evaluated over a reasonable period.
- [ ] **9.6 Create a realistic content plan.** Publish useful tutorials, lessons learned, technical explanations, or case studies that demonstrate expertise.
  - **Verify:** every article is original, technically accurate, and valuable to the intended audience.
- [ ] **9.7 Build genuine professional references and backlinks.** Contribute to projects, communities, open source, and professional publications where relevant.
  - **Verify:** links are earned naturally; do not buy links, spam directories, or use automated link schemes.
- [ ] **9.8 Keep professional profiles complete and consistent.** Review GitHub, LinkedIn, and other profiles linked from the site.
  - **Verify:** links work and the information is truthful and current.
- [ ] **9.9 Establish a monthly SEO review.** Check indexing issues, search performance, broken links, content freshness, and performance regressions.
  - **Verify:** add dated notes below and create follow-up tasks for real issues.
- [ ] **9.10 Re-test after major releases.** Repeat critical checks after route, metadata, CMS schema, or deployment changes.
  - **Verify:** production sitemap, robots, canonical, structured data, metadata, and key routes still work.

---

## Current known changes — verify before marking complete

The following items have been discussed or reported during implementation. They are intentionally not counted as complete until the live result is checked.

- [ ] SEO title and meta description were updated — inspect the production page source and confirm the final text.
- [ ] Google Search Console verification meta tag was added — confirm ownership is verified in Search Console.
- [ ] Open Graph image work was discussed — confirm the deployed `og:image` and social preview.
- [ ] `app/sitemap.ts` was discussed/created — confirm the live `/sitemap.xml` response and its contents.
- [ ] AI crawler configuration was discussed — confirm the actual deployed `/robots.txt` and review each bot policy against current official documentation.

## Verification notes

Record completed work here. Include the date, task ID, what changed, where it was tested, and the result.

| Date | Task ID | Files / URL / tool checked | Result / notes |
|---|---|---|---|
| | | | |
| | | | |
| | | | |

## Useful official references

Use official documentation as the source of truth when implementing or changing behaviour.

### Next.js

- [Metadata and Metadata API](https://nextjs.org/docs/app/getting-started/metadata-and-og-images)
- [Sitemap file convention](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap)
- [Robots file convention](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots)
- [JSON-LD guide](https://nextjs.org/docs/app/guides/json-ld)

### Search engines and performance

- [Google Search Central documentation](https://developers.google.com/search/docs)
- [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google robots.txt guidance](https://developers.google.com/search/docs/crawling-indexing/robots/intro)
- [Google structured data introduction](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)
- [Google Search Console](https://search.google.com/search-console)
- [Bing Webmaster Tools](https://www.bing.com/webmasters/)
- [PageSpeed Insights](https://pagespeed.web.dev/)
- [Web Vitals](https://web.dev/articles/vitals)
- [Schema.org](https://schema.org/)

### AI search crawler documentation

- [OpenAI crawlers and user agents](https://developers.openai.com/api/docs/bots)
- [Anthropic web crawler information](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)
- [Perplexity bots](https://docs.perplexity.ai/guides/bots)
- [Google controls for AI features](https://developers.google.com/search/docs/appearance/ai-features)

---

## Completion definition

The roadmap is complete when all applicable tasks have been implemented, deployed, and verified; any intentionally skipped or not-applicable item is documented with a reason. Completing the checklist improves the site's technical readiness and discoverability, but does not guarantee a particular ranking, traffic level, indexing outcome, or recommendation by an AI system.
