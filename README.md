# Uni Project

Front-end built with plain HTML, CSS and JavaScript. PHP and MySQL get added in a
later phase, at which point the project moves into a local web server's document
root (e.g. XAMPP's `htdocs`).

## Folder layout

```
uni-project/
├── index.html            # entry page
├── pages/
│   ├── about.html
│   └── styleguide.html   # live reference for colours, type and components
├── assets/
│   ├── css/
│   │   ├── style.css     # entry point — pages link only this
│   │   ├── tokens.css    # colours, type, spacing (only place raw hex lives)
│   │   ├── base.css      # reset, headings, layout primitives, focus ring
│   │   └── components.css# buttons, badges, site chrome
│   ├── js/main.js        # page scripts
│   ├── images/           # img, svg, icons
│   └── fonts/            # self-hosted web fonts
├── includes/             # reserved: PHP partials (header.php, footer.php, db.php)
├── database/             # reserved: schema.sql, seed data
├── docs/                 # notes, diagrams, assignment brief
├── .gitignore
├── .gitattributes
└── README.md
```

`includes/` and `database/` are empty placeholders for the PHP/MySQL phase.

## Running it now

All paths are relative, so the site opens straight from the filesystem — double-click
`index.html`. For a local server (recommended once JS grows, and required once PHP
lands), use the VS Code **Live Server** extension or:

```powershell
python -m http.server 8000     # then open http://localhost:8000
```

## Moving the project later

The repository is self-contained: `.git/` sits in the project root, so moving or
copying the whole `uni-project` folder carries the full history with it. Commit
before moving, verify after:

```powershell
git add -A
git commit -m "Checkpoint before move"
# move the folder, then from the new location:
git status
git log --oneline
```

A remote is already configured (`origin`), so `git push` is the safer backup —
pushed history survives even if the local folder is lost.

## Design system

Poppins throughout; pine green, granite neutrals and ember amber. Full reference
with the reasoning and contrast figures: **[docs/design-system.md](docs/design-system.md)**.
To see it rendered, open `pages/styleguide.html`.

## Conventions

- Two-space indentation in HTML, CSS and JS.
- CSS class names use BEM-ish `block__element` naming.
- **No raw hex values outside `tokens.css`.** Components reference the semantic
  tokens (`--text`, `--surface`, `--pine-600`) so a theme change stays in one file.
- Pages link `assets/css/style.css` only — it imports the rest in order.
- New component → new section in `components.css`, plus an entry in the style guide.
- Never commit database credentials — `config.php` and `.env` are already ignored.
