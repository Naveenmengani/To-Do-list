# Study Queue

[![Build and tests](https://github.com/Naveenmengani/To-Do-list/actions/workflows/checks.yml/badge.svg?branch=main)](https://github.com/Naveenmengani/To-Do-list/actions/workflows/checks.yml)

[**Open Study Queue**](https://naveenmengani.github.io/To-Do-list/) · No account required

A small browser-based task list for planning a study session. Add a task, mark it complete, filter the list or remove it. The progress bar tracks completed tasks across filters.

![Study Queue with one of three tasks completed](docs/study-1280.png)

[Mobile screenshot](docs/study-375.png) · [Desktop screenshot](docs/study-1280.png)

## Try it

From the project root, start the local server.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory web
```

Open [Study Queue](http://127.0.0.1:8000). No build step or account is required.

Tasks stay in local storage for this browser and origin. Clearing site data removes them. The app falls back to memory if storage is unavailable.

## Tests

Run `node --test tests/tasks.test.js` with Node 22 or newer. The tests cover empty entries, duplicate labels, duplicate IDs, filters, deletion and recovery from malformed saved data.

The working version lives in `web/`. The earlier Android build files are collected in `android-setup/`. They are incomplete and are not needed for this web version.

## Verified builds

After the Node tests, [Chrome checks](tests/browser.py) verify saved tasks, completion, filtering and removal at desktop and mobile widths. GitHub Actions saves the web files and screenshots. Successful pushes to `main` publish only the contents of `web/` to GitHub Pages. Open the [latest successful main run](https://github.com/Naveenmengani/To-Do-list/actions/workflows/checks.yml?query=branch%3Amain+is%3Asuccess) while signed in to GitHub. Build downloads expire after seven days.
