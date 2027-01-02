# GitHub Guide Template

A [Copier](https://copier.readthedocs.io/) template for guides published on GitHub Pages. Each guide lives in its own repository, with a slide deck made from it.

## What a project gets

Content:

- **Guide**: built from Markdown pages in `src/content/docs/` with [Astro](https://astro.build/) and the [Starlight](https://starlight.astro.build/) theme.
- **Deck**: built from a single Markdown file, `deck/index.md`, with [Marp](https://marp.app/).
- **Diagrams**: rendered from [D2](https://d2lang.com/) specifications in `src/assets/diagrams/` to SVG, for use in both the guide and the deck.

Workflows:

- **Check links**: check that the web links in the guide and the deck still work, on each push and weekly.
- **Check prose**: check the prose for misspellings and repeated words with [Vale](https://vale.sh/).
- **Check diagrams**: check that the SVG files are in sync with their specifications.
- **Deploy site**: deploy the guide to `https://<owner>.github.io/<repo>/` and the deck to `https://<owner>.github.io/<repo>/deck/`.

Pre-commit hooks run the same checks locally.

The `update-template` skill, for Codex, Antigravity, and Claude Code, updates the project to the latest version of the template.

## Which files a project owns

Each file has one owner, the template or the project.
The project owns its content: the guide pages, the diagrams, and the deck.
It also owns the files that it customizes: the styles of the guide and the deck, the favicon, the Starlight options in `src/starlight.mjs`, the Vale vocabulary, the editor settings, `README.md`, `AGENTS.md`, and `LICENSE`.
The template owns the rest, such as the workflows, the tool configuration, and `package.json`.
`copier.yml` lists the project-owned files exactly.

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

Then create the repository on GitHub and set GitHub Actions as the source of its Pages.
Commit the project with `package-lock.json`, which the workflows install from, and push it.
The first push deploys the guide and the deck.

## How to update a project

```sh
copier check-update
copier update --skip-answered
npm install
npm run build
```

`check-update` tells whether the template has a newer version.
`update` needs a clean working tree.
It merges the template's changes into the template-owned files and leaves the project-owned files alone.
Resolve conflicts, if any, before `npm install`, and commit after `npm run build`.

To also get the template's improvements to the project-owned files, ask an agent to use the `update-template` skill, either instead of these commands or after them, before you commit.
The skill is optional: the project works without what it brings over.

## How to adopt a project

If the project differs much from the template, use an agent to bring it in line first, or to do the whole adoption:

```text
Adopt the template from https://github.com/hrytsenko/github-guide-template in this project, on a new branch.
Change the project to fit the template, including README.md and AGENTS.md, but keep the content.
Make sure that the build and the pre-commit hooks pass, and leave the changes uncommitted for review.
```

The workflows run on pushes to `main`: if the default branch of the project has another name, rename it first.
Then, on a branch of the project:

```sh
copier copy --overwrite -x "src/**/topic.*" https://github.com/hrytsenko/github-guide-template .
```

Review the diff of template-owned files and restore the local changes the project needs.
Put the project's Starlight options, such as the sidebar, in `src/starlight.mjs`.
Replace any sample content that the copy added, such as the deck, since it can refer to the sample topic, which `-x` leaves out.
Consider removing dependency updates (such as Dependabot) and workflow audits (such as zizmor), if any, since the template takes care of both for the files it owns.

Then run `npm install` and `npm run build`.
Commit with `.copier-answers.yml`, which later updates start from.

## How to change the template

To try a change, render a project from the working tree, uncommitted changes included:

```sh
copier copy --vcs-ref HEAD . ../sample-guide
```

To release a change, tag it and push the tag.
Copies and updates take the latest tag.

```sh
git tag v0.2.0
git push origin v0.2.0
```

On each push to `main`, each pull request, and weekly, CI renders a project, checks its diagrams, and builds it.
On each push to `main`, CI also audits the workflows of this repository and of the template.
The pre-commit hook runs the same audit locally: install it with `pre-commit install`.

The rules for `copier.yml` are in [AGENTS.md](AGENTS.md).

## How to update dependencies

Dependencies are updated in the template only, so that projects get them through updates.
Dependabot updates the pinned actions in `template/.github/workflows/` and `.github/workflows/`.
The other dependencies of projects are bumped by hand:

- `npm` packages in `template/package.json.jinja`
- hook revisions in `template/.pre-commit-config.yaml`
