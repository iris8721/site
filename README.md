# site

Personal portfolio. SvelteKit 2 + Svelte 5 + TypeScript, with a matrix-rain
canvas background that dims and slows when you hover a project card.

## run

```sh
npm install
npm run dev
```

## build and deploy

The site is fully prerendered (`@sveltejs/adapter-static`); `npm run build`
writes it to `build/`, served by nginx on the VPS from `/var/www/iris8721.dev`.

```sh
npm run build
npm run preview
rsync -r --delete build/ vps:/var/www/iris8721.dev/
```

## notes

- Hovering the title or bio runs a letter-rotation animation.
- Project cards are data-driven — edit the `projects` array in
  `src/routes/+page.svelte`.
