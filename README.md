# LaslesVPN Landing Page

A landing page for a fictional VPN service, built in React from an existing design. Made in 2022.

![Top of the landing page](docs/screenshot.png)

**Built with:** React 18, Sass, Bootstrap 5, Create React App

## What's inside

The goal was to turn a finished design into code: layout, spacing, type and colors, from the hero down to the footer.

- **Sections:** hero, stats, features, pricing plans, server map, testimonials, sign-up banner and footer.
- **Components:** the page is split into `Header`, `Main` and `Footer`. Testimonials share one `SliderCard` component that takes its content through props.
- **Styling:** each component has its own Sass file. Bootstrap handles the container and flex utilities.
- **Test:** a smoke test renders the whole page and checks that the main sections are there.

```
src/
  components/   React components and their styles
  assets/       images
```

## Run it

```
npm install
npm start
```

It opens at http://localhost:3000. Run the test with `npm test`.

## Limitations

- The layout is made for desktop, around 1440 px wide. It does not adapt to tablets or phones yet.
- It is a static page: links, buttons and slider arrows don't do anything.

## Credits

Based on the LaslesVPN landing page design by Didi Kurniawan.
