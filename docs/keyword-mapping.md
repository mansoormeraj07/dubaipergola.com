# Keyword strategy and keyword-to-page map

Full map: [`keyword-mapping.csv`](keyword-mapping.csv) (85 keywords, one row each, with intent, priority, target URL and overlap with the sister sites).

## Data status (read this first)

Search volume and keyword difficulty are **not collected**. The connected OpenSEO account had 1 credit on 10 Dec 2026, and no Search Console data exists yet for dubaipergola.com. The columns `monthly_volume_UAE` and `keyword_difficulty` say "not collected" rather than showing guesses. Priorities (P1–P4) are a qualitative judgement from: commercial intent, how many competitors build dedicated pages for the term (a proxy for demand), relevance to genuine services, and overlap with ecopergola.ae.

To fill in real numbers: run `get_keyword_metrics` for the CSV's keyword column with location United Arab Emirates (one call, up to 700 keywords), then re-sort. After launch, replace estimates with Search Console impressions.

## Principles

1. **One primary topic per page.** Each service page owns one cluster (e.g. louvered + bioclimatic + louvre spelling variants). No two pages on this site target the same primary term.
2. **Dubai first, honestly.** The domain already carries "Dubai". Copy mentions Dubai where natural, never as stuffing. Other emirates are handled through WhatsApp, not with location pages, until service there is confirmed.
3. **No doorway pages.** No "pergola in [community]" pages with swapped place names. Communities are listed once, on the home page and in the enquiry form.
4. **Never copy ecopergola.ae text.** Updated 2026-12-14: the owner wants dubaipergola.com to rank at the top, so it now has its own guides on cost, approvals and maintenance too, written from a different angle (homeowner checklists, quote comparison). Two company domains on page one is a win; duplicate text is not. Project pages are synced from ecopergola.ae automatically, but only the facts and photos are reused: the page text is generated here.
5. **Products not confirmed are on HOLD.** Retractable / sliding-roof pergolas and wooden pergolas have no page until the owner confirms they are offered.

## Clusters and target pages

| Cluster | Primary keyword | Secondary / variants | Target page |
|---|---|---|---|
| Brand / head | pergola dubai | pergola in dubai, pergola company dubai, pergola contractors dubai, pergola company uae | `/` |
| Aluminium | aluminium pergola dubai | aluminum pergola dubai, aluminium pergola uae | `/pergolas/aluminium-pergolas/` |
| Louvered | louvered pergola dubai | bioclimatic pergola dubai, louvre pergola dubai | `/pergolas/louvered-pergolas/` |
| Motorized | motorized pergola dubai | motorised, automatic, smart pergola dubai | `/pergolas/motorized-pergolas/` |
| Fixed | fixed aluminium pergola dubai | slatted pergola dubai | `/pergolas/fixed-roof-pergolas/` |
| Glass roof | glass pergola dubai | glass roof pergola, aluminium glass pergola dubai | `/pergolas/glass-roof-pergolas/` |
| Custom | custom pergola dubai | pergola design dubai | `/pergolas/custom-pergolas/` |
| Glass rooms | glass room dubai | glass rooms dubai, aluminium glass room dubai, outdoor/garden glass room | `/glass-aluminium/glass-rooms/` |
| Enclosures | sliding glass enclosure dubai | terrace glass enclosure, pergola glass sliding doors | `/glass-aluminium/sliding-glass-enclosures/` |
| Villa | villa pergola dubai | — | `/applications/villa-pergolas/` |
| Garden | garden pergola dubai | outdoor pergola dubai, backyard pergola | `/applications/garden-pergolas/` |
| Rooftop | rooftop pergola dubai | terrace pergola, balcony pergola | `/applications/rooftop-terrace-pergolas/` |
| Pool | poolside pergola dubai | pool pergola | `/applications/poolside-pergolas/` |
| Commercial | restaurant pergola dubai | commercial pergola, hotel pergola | `/applications/restaurant-hotel-pergolas/` |
| Car parking | car parking pergola dubai | car port pergola, carport aluminium | `/applications/car-parking-pergolas/` |
| Price | pergola price dubai | pergola cost dubai | `/faq/` + cost sections on each service page |
| Choosing | which pergola is best | types of pergola roof | `/pergola-finder/` |
| Guides | glass room vs pergola; how to keep pergola cool; pergola colour; pergola lighting; planning checklist | — | `/guides/...` |

## Search intent notes

- **Commercial-local** ("X pergola dubai"): visitors want to see the option, rough cost factors, proof of competence and an easy way to ask for a price. Every service page leads with a plain-English explanation, then highlights, then detail, FAQs and three conversion routes (WhatsApp, call, form).
- **Price** queries: competitors avoid numbers. We explain cost drivers and offer a first estimate from photos. If the owner later approves indicative price ranges, adding them to service pages is the single biggest content upgrade available.
- **Informational / choosing**: served by the pergola finder and guides, which link into service pages.

## Blog / guide plan (next 6 months)

Published now (5): glass room vs pergola; planning checklist; summer comfort; colour choice; lighting.

Next candidates (only topics not already covered on ecopergola.ae):
1. Glass room air conditioning: what to plan before the glass goes in.
2. Pergolas for majlis and outdoor entertaining.
3. Wind and pergolas on Palm Jumeirah / coastal plots: design considerations.
4. Outdoor kitchens under a pergola: ventilation, materials, lighting.
5. Sliding vs folding glass for terraces.
6. What a good pergola quotation should include (line items to compare).
7. Project case studies (once photos and details are approved).

Publishing rule: drafts are written as Markdown in `src/content/guides/` with `draft: true`, reviewed by a person, then set to `draft: false`. Nothing is auto-published.
