# Dhairya Dhaka — PM portfolio (dhairyadhaka.in)

Static website served by GitHub Pages from the `main` branch of this repo. There is no build step: every file is served as-is.

## Who I am / how to work with me
- I'm a Product Manager with no coding background. Explain changes in plain English first, keep steps small, and tell me what to check after each change.
- Ask before deleting or renaming pages.
- Commit with a short, clear message after each change, then push to `main`. The site updates 1–2 minutes after a push.

## File map
| File | What it is |
|---|---|
| `index.html` | Homepage, light theme |
| `dark.html` | Homepage, dark theme |
| `<case-study>.html` / `<case-study>-dark.html` | One page per project, light and dark: `claim-status-agent`, `agent-metrics-dashboard`, `payer-mapping-skill`, `insurance-discovery-agent`, `agent-simulation-lab`, `project-desk`, `foodlit` |
| `assets/` | Photo, screenshots, and `preview.png` (the picture shown when a link is shared). The two `react*.js` files are no longer used by any page. |
| `assets/home.css`, `assets/home.js` | Homepage layout, day/night theme and note form |
| `assets/viz.css`, `assets/viz.js` | The two moving project visuals and the "Pause animations" button (homepage and Claim Status page) |
| `assets/tools/` | Tool logos for "What I build with" (Devicon, Simple Icons and the makers' own files). GitHub and Cursor follow the theme's ink colour. Only list a tool with a real example beside it. |
| `assets/ui.css`, `assets/ui.js` | Shared interactions used by every page (each page sets its colour tokens, `--ui-*`, in its `<style>`) — see "Interactions" below. Pages load them as `ui.css?v=N` / `ui.js?v=N`: **after changing either file, bump N on every page** so visitors don't get a stale cached copy. |
| `CNAME` | Custom domain (`dhairyadhaka.in`). Never delete it. |

## How the pages work
- **Case-study pages** are plain HTML with inline styles. Edit the text directly.
- **Homepage (`index.html`, `dark.html`)** is plain HTML. The two files are identical except for the colour line (`--c-*`) in `<head>`, the theme button and the links to dark pages. Five sections: intro, Work at Infinx, Personal projects, About, Contact.
  - Big cards: Claim Status Agent, FoodLit. Every other project is a one-line row.
  - The tools row is listed twice so it can loop: edit both lists.
  - Quotes: a hidden `QUOTES` note in About marks where real, approved quotes go.
- **Auto theme:** the homepage switches to `dark.html` between 7 pm and 7 am on the visitor's clock. A manual choice made with the sun/moon button is remembered for the visit (sessionStorage key `dd-theme-choice`).
- **Interactions** (`assets/ui.css` + `assets/ui.js`):
  - *Motion rule:* only project visuals and the tools row move. No fade-ins or rolling numbers.
  - *Screenshots:* wide ones use `class="shots-wide"` (first one full width, the rest in pairs). Every screenshot and caption is always fully visible.
  - *Highlight:* one key phrase per summary, never a whole paragraph.
  - *Bar chart:* FoodLit's meals-per-week chart is live HTML (`.ui-chart`), built from the same numbers as `assets/fl-10.png` (4, 5, 5, 6, 9, 8, 7, 11, 6).
- **Note form:** posts to Formspree (`https://formspree.io/f/xppqdjok`). It asks for a note and a LinkedIn profile link.

## Rules (important)
1. **Every change goes to both versions:** light and dark homepage, and both versions of a case study.
2. **Keep employer content general.** Describe the problem, the decision and what was learned, not internal results.
3. **No confidential employer details:**
   - no client names, internal system names or exact internal numbers
   - no vendor names on the homepage
   - keep numbers rounded, e.g. "2.1M+", "~140,000 hours"
   - no client-level results, vendor comparisons, roadmaps or known gaps
   - every company page carries the short privacy note under the TL;DR; pages with screenshots say the screenshots are altered to hide company information
4. **Never invent results.** Missing numbers stay as visible placeholders like `[X]` until I give real ones.
5. **Keep the look:** minimal; white/grey/black, Geist font. Yellow (`#FFE58A`) is only for key numbers, the main button, the moving step in a visual, and the sticky-note details.
6. **Check phone width** (about 390px) still works after layout changes.

## Preview locally
```bash
python3 -m http.server 8000
# then open http://localhost:8000
```
