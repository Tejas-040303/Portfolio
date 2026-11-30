# Portfolio

My personal portfolio — a single-page React site with a hero banner, skills, selected projects, education and a working contact form.

**Live:** [portfolio-tejas-projects-98fc7e33.vercel.app](https://portfolio-tejas-projects-98fc7e33.vercel.app)

---

## Sections

| Section | Component |
| :--- | :--- |
| Hero banner with social links | `Banner.js` |
| Skills | `Skills.js` |
| Projects carousel | `Projects.js`, `ProjectCard.js` |
| Education | `EducationCard.js` |
| Contact form | `Contact.js` |
| Navigation and footer | `NavBar.js`, `Footer.js` |

## Stack

| Layer | Technology |
| :--- | :--- |
| UI | React 18 · Create React App 5 |
| Styling | Bootstrap 5 · react-bootstrap · animate.css |
| Motion | react-on-screen (scroll reveal) · react-multi-carousel |
| Routing | react-router-dom with hash links |
| Contact form | Express (`server.js`) · Nodemailer · Google APIs |
| Newsletter | react-mailchimp-subscribe |

## Run it

```bash
cd personal-portfolio
npm install
npm start          # http://localhost:3000
```

The contact form posts to a small Express server, which needs its mail credentials in the environment:

```bash
node server.js
```

The resume is served from `public/Resume.pdf`.

## Deploy

Built with `npm run build` and deployed to Vercel.

> `build/` is committed to this repository. It should not be — Vercel builds from source, and a committed build directory makes every diff unreadable. Removing it is the first cleanup worth doing.

## Next

- Delete `build/` from version control and add it to `.gitignore`.
- Add a `.env.example` for the contact server.
- Move the project cards into a data file, so adding a project is one object rather than a component edit.
