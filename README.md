## Personal Portfolio

This is the code for my developer portfolio. I built it to introduce myself, highlight what I’m learning, and keep a tidy list of projects, experience, and education in one place. It’s a simple React + Tailwind setup so I can iterate fast and keep styling consistent.

## Live Site

[Live Production Site](https://udayanmal.vercel.app)

Deployment: Vercel (auto builds from `main`).  
Bundle: Vite build output in `dist/` served as static assets.  
Purpose: Public showcase for projects, roles, and quick resume access.

> If the site looks outdated, pull the repo and check the latest commits— I deploy frequently while iterating.

## Tech Stack

- React 18 (Vite)
- Tailwind CSS
- EmailJS (contact form)
- React Icons / small utility libs

## Sections

- About – short intro and resume links.
- Skills – grouped (Frontend, Backend, Languages, Tools).
- Projects – modal gallery with code + live links.
- Experience – campus & open‑source roles (fest ambassador, contributor, etc.).
- Education – current B.Tech + earlier schooling.
- Contact – form + social links.

## A Few Highlighted Projects

| Project | What it does |
| ------- | ------------ |
| Finora (Personal Finance & Subscriptions) | Track spending, receipts, subscriptions; AI assist + Stripe billing. |
| AI Resume Builder | Generate and edit multiple resume versions with AI help; PDF export + share links. |
| QuickCart | Minimal e‑commerce: cart, checkout (Stripe / COD), seller dashboard. |
| Cinephile | Movie discovery with TMDb + Appwrite for trending data. |
| Nexora | Interactive landing page focusing on smooth motion + clean layout. |
| Weather App | Fast city weather lookup via OpenWeatherMap. |

## Experience (Concise)

- Techfest IIT Bombay – College Ambassador (2025– )
- Cognizance IIT Roorkee – Campus Ambassador (2024–25)
- Mood Indigo IIT Bombay – Indigo Squad (2024)
- GirlScript Summer of Code – Open Source Contributor (2024)
- Rendezvous IIT Delhi – Campus Ambassador (2024)
- Tryst IIT Delhi – Campus Ambassador (2024)

## Education

- B.Tech CSE, Guru Nanak Institute of Technology (2022–Present)
- WBCHSE Class XII – 85.6%
- WBBSE Class X – 83.14%

## Running Locally

```bash
git clone https://github.com/udayan-mal/portfolio.git
cd portfolio
npm install
npm run dev
```

Build output (for deployment):
```bash
npm run build
```

## Customization Notes

- Project data, skills, education, and experience live in `src/constants.js`.
- Global styles: `src/index.css` + Tailwind config.
- Each section is a component under `src/components`.

## Why I Built It

I wanted one clean place that actually reflects what I’m doing right now instead of sending people a bunch of separate links (GitHub repo list, resume PDF, social profiles, etc.). Building it myself lets me:

- Update a project or experience in a minute (just edit `constants.js`).
- Practice the stack I use most (React, Tailwind, modern tooling) on something real.
- Show more context than a resume line can (tech used, links, visuals).
- Keep the design lightweight, fast, and easy to extend later (blog, dark mode tweaks, more AI projects… whatever comes next).

I kept the code structure very simple: clear folders, small components, and all data grouped. That makes it easy for future me to maintain and for anyone reading the code to understand it quickly.

## License / Use

Feel free to reference structure or ideas. Please replace my content with your own if you fork.

---
If this helped you or gave you ideas, a star is appreciated.
– Udayan
