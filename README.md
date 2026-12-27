# rftw-website

Hosted code for the Ripples from the Well website (Webflow).

## hero-survey

The Home hero since 2026-12-27: a globe drawn in survey lines turns from the visitor's city to Uganda, its lines become Uganda's height lines, and a relief map with four places (one at a time) fills in. Same on phones, where the globe waits until it is on screen. 182 KB compressed.

Webflow section needs: `id="hero"` holding `.hero-journey_body` and `.hero-journey_copy`. If the scripts fail, it stays a normal hero.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Ripples-from-the-Well/rftw-website@REF/hero-survey/hero.css">
<script defer src="https://cdn.jsdelivr.net/gh/Ripples-from-the-Well/rftw-website@REF/hero-survey/lines.js"></script>
<script defer src="https://cdn.jsdelivr.net/gh/Ripples-from-the-Well/rftw-website@REF/hero-survey/hero.js"></script>
```

Starting point: `window.RIPPLES_ORIGIN` (`{name, lon, lat}`), then the browser's time zone, then Hutchinson. Map data: AWS Terrain Tiles.

## hero-journey

The Home hero before that (kept so it can go back). A dot globe that turns from the visitor's city to Uganda, then opens a relief map with a few places to learn about.

The heading, paragraph and buttons are ordinary Webflow elements. `loader.js` adds the canvas and controls around them, so if the script fails the section is still a normal hero.

Webflow section needs: `id="hero"`, and inside it elements with the classes `hero-journey_body`, `hero-journey_copy` (holding a paragraph) and `hero-journey_cta`.

Page code (pin `@REF` to a commit or tag, never a branch):

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Ripples-from-the-Well/rftw-website@REF/hero-journey/hero.css">
<script defer src="https://cdn.jsdelivr.net/gh/Ripples-from-the-Well/rftw-website@REF/hero-journey/loader.js" data-geo="https://ripples-geo.shrill-credit-5613.workers.dev/"></script>
```

Starting point, in order: `window.RIPPLES_ORIGIN`, `?from=Europe/London` (testing), the city lookup (`data-geo`), the browser's time zone, Hutchinson.

## worker/ripples-geo.js

Cloudflare Worker behind `data-geo`. Returns `{name, lon, lat}` for the visitor's city from Cloudflare's own request data. Stores nothing, never returns an IP address, and only answers the sites in its `ALLOWED` list (add more with an `ALLOWED_ORIGINS` variable, comma separated).
