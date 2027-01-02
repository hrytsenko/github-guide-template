# Agent instructions

See [README.md](README.md) for the questions, the ownership of files, and how to develop and release the template.

## Vision

This is a lightweight template that focuses on an opinionated setup for new guides. Existing guides can adopt it too, but it does not try to cover every variant of them: users can rely on agents to bring a project in line with the template before they adopt it, or to fix it when the adoption fails.

Keep the template straightforward. When a project does not fit, prefer a change in the project over an option or a special case in the template.

## Copier

Each project-owned file is listed twice in `copier.yml`: in `_skip_if_exists`, which keeps the file on copy when it already exists, and in the update block of `_exclude`, which keeps updates from changing the file or recreating it once deleted. Keep both lists identical. When they change, check the ownership that `README.md` and `template/AGENTS.md.jinja` describe. When projects need to change a template-owned file, give them a project-owned file that it imports, as `astro.config.mjs` does with `src/starlight.mjs`.

Patterns in `copier.yml` follow the `.gitignore` syntax and match the paths in the project, after `.jinja` is dropped. They start with `/` to match from the root of the project. A folder pattern has no trailing slash: Copier matches a folder by its path without one, so `/scripts/` skips the files in the folder but still creates it empty, while `/scripts` skips both.

After a change to `copier.yml`, render a project into a new folder and check that it has the files it should and no others, empty folders included:

```sh
copier copy --vcs-ref HEAD --defaults -d owner=octo -d author=Octo -d title=Sample -d tagline=Sample. . ../sample-guide
```

## Skills

A skill for projects is written once, in `template/.agents/skills/`, where Codex and Antigravity look for it. Claude Code looks in `.claude/skills/`, so a one-line `.jinja` file there includes the skill. Do not replace it with a symlink: on Windows, Copier renders a symlink as a text file unless both the system and Git are set up for symlinks.

The `update-template` skill brings over the changes to project-owned files, which Copier leaves alone. It is optional: a project must build and pass its checks after `copier update` alone. Keep the skill about the intent, not the steps.

## Dependencies

The tools that check this repository are bumped by hand: Copier in `.github/workflows/check-template.yml`, and zizmor in `.github/workflows/audit-workflows.yml` and `.pre-commit-config.yaml`. Keep the zizmor version the same in both files, since no check compares them.
