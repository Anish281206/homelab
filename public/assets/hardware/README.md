# Hardware photos

Drop your own hardware photography in `public/assets/hardware/` when it's ready. Recommended:

- **Format:** `.webp` (fallback `.jpg`), 1600–2000 px wide, under 250 KB each.
- **Naming:** `laptop-2018.webp`, `intel-nuc.webp`, `desktop-tower.webp`, `raspberry-pi.webp`.
- **Use:** replace the inline SVG illustrations in `app/_content/home.jsx`, `app/_content/why.jsx`, and `app/_content/blog.jsx`.

Example replacement for the hero laptop illustration:

```html
<img className="hardware-photo" src="/assets/hardware/laptop-2018.webp"
     alt="A 2018 laptop running Ubuntu Server with the Immich dashboard on screen"
     width={800} height={600} loading="lazy" />
```

Add a `.hardware-photo` rule (object-fit: cover; border-radius) in `css/components.css` if you use photos inside the device card.

If you want Open Graph preview images, export a 1200×630 JPG and reference it with
the Next.js Metadata API in `app/` page modules.
