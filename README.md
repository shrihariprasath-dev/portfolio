# Shrihariprasath Basuvaiyan · Portfolio

Personal portfolio of Shrihariprasath Basuvaiyan, Software Engineer Expert at ZF
(automotive embedded software, AUTOSAR, IoT, ADAS, SDV and EV technology).

Built with React, Vite, Tailwind CSS v4, Framer Motion and React Three Fiber.
The theme is dark blue and white; colour tokens live in `src/index.css` (`@theme`).

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
npm run lint
```

## Updating content

Content follows the CV in `src/assets/Shrihariprasath_Basuvaiyan_CV_2026.pdf`
(the file behind the "Download CV" button). Each section keeps its data at the
top of its component in `src/components/`.

## Contact form

Copy `.env.example` to `.env` and fill in the EmailJS keys to send messages
through EmailJS. Without them, the form opens the visitor's mail client.
