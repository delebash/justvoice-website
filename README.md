# JustVoice website

The public website for [JustVoice](https://github.com/delebash/JustVoice). [Visit the site](https://delebash.github.io/justvoice-website/).

## Development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Development mirrors Help from `../JustVoice/docs`. Production builds mirror the latest app release’s
`docs.tar.gz` using the shared scripts in [just-core](https://github.com/delebash/just-core/tree/main/website).

## Publishing

Set the GitHub Pages source to **GitHub Actions**. Run `npm run deploy` to build and publish the site
with the latest app release’s docs. Use `npm run deploy -- --dry-run` to verify the build first.
