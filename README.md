# purinkai001.github.io

Personal showcase site of **Purin Denkawin**: medical student and ML/software engineer.

**Live:** https://purinkai001.github.io

A single scrolling page told in four chapters (chemistry, medicine, machine learning, software). One low-poly 3D structure reshapes at each chapter: molecule → DNA helix → neural network → server hub → sphere.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router, static export)
- [Tailwind CSS](https://tailwindcss.com) 4
- [three.js](https://threejs.org) for the 3D structure
- [GSAP](https://gsap.com) ScrollTrigger + [Lenis](https://lenis.darkroom.engineering) for scroll animation

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

## Deploy

Pushing to `main` deploys automatically through GitHub Actions (`.github/workflows/deploy.yml`) to GitHub Pages. In the repo settings, Pages → Source must be set to **GitHub Actions**.

## Where things live

| Path | What |
|---|---|
| `app/page.tsx` | Page structure and chapter copy |
| `app/_components/story/` | 3D canvas, shapes, chapter cards, progress rail |
| `app/_components/ChapterML.tsx` | CRIFFIN video and specs |
| `app/_components/ChapterFullstack.tsx` | Project reel (edit the `panels` list to add projects) |
| `public/media/` | Screenshots and video thumbnails |
| `public/Purin-denkawin-CV.pdf` | CV linked from the nav and contact section |
