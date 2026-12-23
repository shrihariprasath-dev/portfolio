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

The form sends messages to `EMAIL` in `src/components/contact/Contact.jsx`
through [FormSubmit](https://formsubmit.co), with no keys or account. The first
submission from the live site makes FormSubmit email that address an activation
link; messages are delivered only after it is clicked. Changing the address
means activating again.
