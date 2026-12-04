# Kevin Biddle Portfolio

A static portfolio site built with Astro for https://kdbiddle.github.io.

## Local development

Install dependencies with npm install, start the development server with npm run dev, and create a production build with npm run build. Use npm run preview to inspect the built output locally.

## Deployment

The GitHub Actions workflow in .github/workflows/deploy.yml builds the site and deploys it to GitHub Pages when changes reach master. In the repository settings, Pages must use GitHub Actions as its publishing source.

The repository name is kdbiddle.github.io, so the site is served from the domain root and does not need an Astro base path.
