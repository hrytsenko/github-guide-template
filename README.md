# GitHub Guide Template

A [Copier](https://copier.readthedocs.io/) template for guides published on GitHub Pages. Each guide lives in its own repository, with a slide deck made from it.

## What a project gets

Content:

- **Guide**: built from Markdown pages in `src/content/docs/` with [Astro](https://astro.build/) and the [Starlight](https://starlight.astro.build/) theme.
- **Deck**: built from a single Markdown file, `deck/index.md`, with [Marp](https://marp.app/).
- **Diagrams**: rendered from [D2](https://d2lang.com/) specifications in `src/assets/diagrams/` to SVG, for use in both the guide and the deck.

Workflows:

- **Check diagrams**: check that the SVG files are in sync with their specifications.
- **Check links**: check that the web links in the guide and the deck still work, on each push and weekly.
- **Check prose**: check the prose for misspellings and repeated words with [Vale](https://vale.sh/).
- **Deploy site**: deploy the guide to `https://<owner>.github.io/<repo>/` and the deck to `https://<owner>.github.io/<repo>/deck/`.

Pre-commit hooks run the same checks locally.

## Which files a project owns

Each file has one owner, the template or the project. The project owns its content: the guide pages, the diagrams, and the deck. It also owns the files that it customizes: the styles of the guide and the deck, the favicon, the Starlight options in `src/starlight.mjs`, the Vale vocabulary, the editor settings, `README.md`, `AGENTS.md`, and `LICENSE`. The template owns the rest, such as the workflows, the tool configuration, and `package.json`. `copier.yml` lists the project-owned files exactly.

## How to create a project

You need Copier, Node.js, Git, and pre-commit.

```sh
copier copy https://github.com/hrytsenko/github-guide-template <repo>
cd <repo>
git init -b main
npm install
pre-commit install
```

Copier renders the project from the latest tagged version of the template, and asks:

- `owner` and `repo`: the GitHub user and repository, in lowercase.
- `author`, `title`, and `tagline`: the author's full name for the license, the title of the guide, and its one-line summary.

It records the answers and the version in `.copier-answers.yml`, which later updates start from.

Then create the repository on GitHub and set GitHub Actions as the source of its Pages. Commit the project with `package-lock.json`, which the workflows install from, and push it. The first push deploys the guide and the deck.

## How to update a project

```sh
copier check-update
copier update --skip-answered
npm install
npm run diagrams
```

`check-update` tells whether the template has a newer version. `update` needs a clean working tree. It merges the template's changes into the template-owned files and leaves the project-owned files alone. Conflicts, if any, appear as inline markers: resolve them before `npm install`. `npm run diagrams` renders the diagrams again, since a new version of D2 changes the SVG files. Then commit.

## How to adopt a project

If the project differs much from the template, use an agent to bring it in line first, or to do the whole adoption:

```text
Adopt the template from https://github.com/hrytsenko/github-guide-template in this project, on a new branch.
Follow "How to adopt a project" in its README. Change the project to fit the template, including README.md
and AGENTS.md, but keep the content and the sidebar. Make sure that the build and the pre-commit hooks pass,
and leave the changes uncommitted for review.
```

The workflows run on pushes to `main`: if the default branch of the project has another name, rename it first. Then, on a branch of the project:

```sh
copier copy --overwrite -x "src/**/topic.*" https://github.com/hrytsenko/github-guide-template .
```

`-x` leaves out the sample topic page and its diagram, and project-owned files that already exist stay as they are. Review the diff of template-owned files and restore the local changes the project needs. Put the project's Starlight options, such as the sidebar, in `src/starlight.mjs`, which the template's configuration imports. Replace any sample content that the copy added, such as the deck, since it can refer to the topic that `-x` leaves out. Consider removing dependency updates (such as Dependabot) and workflow audits (such as zizmor), since the template takes care of both for the files it owns.

Then run `npm install` and `npm run diagrams`, which renders the diagrams with the template's version of D2 and removes any SVG in `src/assets/diagrams/` that has no specification. Commit with `.copier-answers.yml`, which later updates start from.

## How to change the template

To try a change, render a project from the working tree, uncommitted changes included:

```sh
copier copy --vcs-ref HEAD . ../sample-guide
```

To release a change, tag it and push the tag. Copies and updates take the latest tag.

```sh
git tag v0.2.0
git push origin v0.2.0
```

On each push to `main` and each pull request, CI renders a project, then installs and builds it, and checks its diagrams. On each push to `main`, CI also audits the workflows of this repository and of the template. The pre-commit hook does the same locally: install it with `pre-commit install`.

The rules for `copier.yml` are in [AGENTS.md](AGENTS.md).

## How to update dependencies

Dependencies are updated in the template only, so that projects get them through updates rather than from a second source that conflicts with them. Dependabot updates the pinned actions in `template/.github/workflows/` and `.github/workflows/`. The rest are bumped by hand: the `npm` packages in `template/package.json.jinja`, the hook revisions in `.pre-commit-config.yaml` and `template/.pre-commit-config.yaml`, and the versions of zizmor and Copier that the workflows pin. Keep the zizmor version the same in the workflows and the hook.
