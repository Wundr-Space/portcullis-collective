# Portcullis Collective

The website for the Portcullis Collective: people who start things round Portchester, Fareham, Portsmouth, Gosport and Havant, working out together how to keep them going.

Live at **collective.wundr.dev**.

## What's here

- `site/index.html`: the landing page, with the sign-up form
- `site/thanks.html`: the page people see after signing up
- `site/vision.html`: the draft vision, for the first meeting to shape
- `site/styles.css`: shared styles
- `site/portcullis-collective-poster.pdf` and `.png`: the poster, to download and share
- `.github/workflows/deploy.yml`: deploys `site/` to Netlify on every push to `main`

The site is plain HTML and CSS, with no build step. Edit a file, push to `main`, and it goes live.

## How deployment works

A GitHub Action runs the Netlify CLI and publishes the `site` folder. It needs two repository secrets:

| Secret | Where to get it |
| --- | --- |
| `NETLIFY_AUTH_TOKEN` | Netlify: User settings › Applications › Personal access tokens |
| `NETLIFY_SITE_ID` | Netlify: the site's Site configuration › General › Site ID |

The sign-up form is handled by Netlify Forms. Submissions appear in the Netlify dashboard under Forms. Form detection must be switched on for the site.

## Licence

This project is shared openly so others can build on it.

- **Code** (HTML, CSS, workflow): [MIT](LICENSE)
- **Written content and design**: [CC BY 4.0](LICENSE-CONTENT.md). Reuse it freely, with credit.

### Starting your own collective?

Fork away, and please do. The licences cover the code and the words, not the name: "Portcullis Collective" and "Portcullis" belong to their owners. Give your version a name of its own, and remove our names, contact details and meeting details before you publish it.

## Contributing

This is a community project, built in the open. Suggestions and pull requests are welcome.
