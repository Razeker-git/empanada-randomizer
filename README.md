# Sorteador de Empanadas / Empanada Randomizer

A tiny bilingual (pt-BR / en) web app for **Bar do Seu Zé** that spins through the empanada menu and picks a random one, with filters for category and dietary tags (vegetarian, vegan, lactose-free).

## Running it

No build step — just open `index.html` in a browser.

## Files

- `index.html` — page structure and layout
- `style.css` — styling
- `data.js` — the menu data (`EMPANADAS`) and tag metadata (`TAG_META`)
- `app.js` — filtering, spin animation, and result rendering logic

## Updating the menu

Add or edit entries in the `EMPANADAS` array in `data.js`. Each item supports:

- `name` / `nameEn` — display name (pt-BR / English)
- `price` — number, in BRL
- `category` — `"salgada"` or `"doce"`
- `desc` / `descEn` — description (pt-BR / English)
- `tags` — array of tag keys from `TAG_META` (e.g. `"vegetariana"`, `"vegana"`, `"lactose"`, `"pimenta"`)
