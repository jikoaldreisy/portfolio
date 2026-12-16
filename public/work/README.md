# Project screenshots

Drop image files here, then list them on the project in `content/resume.ts`:

```ts
shots: [
  {
    src: "/work/ims-dashboard.png",
    alt: "Stock list showing parts, quantities on hand and reorder levels",
    caption: "Stock list",
  },
],
```

Notes:

- `src` is the path from `public/`, so `public/work/foo.png` is `/work/foo.png`.
- `alt` is what a screen reader gets instead of the picture. Describe what the
  screen shows, not "screenshot".
- Keep each file under ~300 KB. PNG for UI, JPEG for anything photographic.
- **Check for client data before exporting.** Real customer names, prices or
  contact details should be replaced with sample data first — this repo and the
  deployed site are both public.
