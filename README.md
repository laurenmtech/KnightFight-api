# ⚔️ Knight Fight

A full-stack browser game where knights duel monsters, turn by turn. Originally a CS163 console game (OOP in Java), reborn as a three-tier web app.

This repo holds **both halves** of the project:

| Folder | What it is | Stack |
| ------ | ---------- | ----- |
| [`knightFight-api/`](./knightFight-api) | The server — game rules, combat, and data | Node.js · Express · PostgreSQL · Drizzle |
| [`knightFight-web/`](./knightFight-web) | The client — screens and battle UI | React · Vite |

The API serves JSON; the web app consumes it. Nothing crosses lanes.

## Getting started

Each app is independent and installs on its own:

```bash
# Backend
cd knightFight-api
npm install
npm run dev        # runs on http://localhost:3001

# Frontend (in a second terminal)
cd knightFight-web
npm install
npm run dev        # runs on http://localhost:5173
```

The backend needs a PostgreSQL database and a `.env` file with `DATABASE_URL`
(gitignored — never commit it). Seed some knights, fortunes, and monsters to
fight with:

```bash
cd knightFight-api
node seed.js
```

## Want the story instead?

The [API readme](./knightFight-api/README.md) tells the tale of the realm — the
knights, their Fortunes, and how a battle is set up — no code required.

## The blueprint

`knightfight-blueprint.html` is the architecture map: how each old Java class
became a tier of the web app, the data model, and the API plan. Open it in a
browser.
