## Personal Portfolio

This is the code for my developer portfolio. I built it to introduce myself, highlight what I’m learning, and keep a tidy list of projects, experience, and education in one place. It’s a simple React + Tailwind setup so I can iterate fast and keep styling consistent.

## Live Site

Deployed on Vercel. (Update this with the final URL if it changes.)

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

I wanted a space I control instead of scattered links. Keeping everything in React with small, readable components makes updates quick (new project, new experience, etc.). Tailwind keeps styling friction low.

## License / Use

Feel free to reference structure or ideas. Please replace my content with your own if you fork.

---
If this helped you or gave you ideas, a star is appreciated.
– Udayan
