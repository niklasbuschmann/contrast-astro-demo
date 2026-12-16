# Contrast for Astro

This starter builds the [live demo](https://niklasbuschmann.github.io/contrast-astro-demo/). The [Contrast theme](https://github.com/niklasbuschmann/contrast-astro) is an npm dependency.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:4321](http://localhost:4321/) and edit [the welcome post](src/content/blog/welcome.md).

![Contrast homepage with the welcome post and a landscape drawn with sine waves](.github/preview.png)

## Make it yours

| File | What to change |
| --- | --- |
| [astro.config.mjs](astro.config.mjs) | Set the title, author, menu and theme options. |
| [src/content/blog/](src/content/blog/) | Replace the example posts with Markdown or MDX. |
| [src/pages/about.astro](src/pages/about.astro) | Edit the About page or use it as a starting point for another page. |
| [src/components/Hills.astro](src/components/Hills.astro) | See how to use an Astro component in [an MDX post](src/content/blog/sine-waves.mdx). |
| [public/assets/](public/assets/) | Store static files such as the About illustration. |

Run `npm update contrast-astro` to update the theme and commit the updated lockfile.

## Deploy

### GitHub Pages

1. Push the project to the `main` branch of a GitHub repository.
2. In **Settings → Pages**, select **GitHub Actions** as the source.
3. In **Actions → Deploy to GitHub Pages**, select **Run workflow** on `main`.

The [workflow](.github/workflows/deploy.yml) reads the site origin and base path from GitHub Pages and deploys each subsequent push to `main`.

### Other static hosts

Set `SITE_URL` to your public origin, for example `https://example.com`. For a subdirectory, set `BASE_PATH` to its path, for example `/notes`.

Run `npm run build` and publish `dist/`. Use `npm run preview` to check the build locally with the same environment variables.

[Unlicense](UNLICENSE.txt).
