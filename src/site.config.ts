// ─────────────────────────────────────────────────────────────
//  YOUR SITE SETTINGS — the one file for "who I am"
//  Change these and the header, footer, home page, and browser
//  tab titles all update. (Your bio lives in src/content/pages/about.md)
// ─────────────────────────────────────────────────────────────

export const site = {
  // Shown in the header, footer, and browser tab
  name: "Your Name",

  // The big line on the home page. One sentence about what you make.
  tagline: "An artist making things worth looking at.",

  // A short paragraph under the tagline
  intro:
    "Replace this with two or three sentences about your practice: what you make, what you care about, and what you're working on now.",

  // Used by search engines and when your link is shared (keep it under ~160 characters)
  description: "Portfolio of Your Name — selected work in ...",

  // Shown in the footer. Delete the line if you'd rather not show an email.
  email: "you@example.com",

  // Top navigation. Add a page to src/pages/, then add a line here to link to it.
  nav: [
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
  ],

  // Footer links. Add, remove, or rename freely.
  social: [
    { label: "Instagram", url: "https://instagram.com/" },
    { label: "Vimeo", url: "https://vimeo.com/" },
  ],
};
