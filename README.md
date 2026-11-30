# My Portfolio

A portfolio website built with [Astro](https://astro.build). The big idea:

> **One project = some images + one text file.**
> Put them in the right folders and Astro builds the project page, the card on the home page, and the link in the work grid for you.

Your site lives at **https://YOUR-USERNAME.github.io** and updates a minute or two after every change you commit.

## Add a project

1. **Upload your images.** Open the `src/assets/work` folder, then **Add file → Upload files**. Name images with the project name first, lowercase, dashes instead of spaces: `salt-flats-cover.jpg`, `salt-flats-01.jpg`. JPG or PNG, under 25 MB each.
2. **Ask Claude to write the project file.** Copy the prompt below into [claude.ai](https://claude.ai), fill in the parts in [brackets], and attach the same images.
3. **Create the file.** Open the `src/content/work` folder, then **Add file → Create new file**. Name it `salt-flats.md` (your project name, lowercase, dashes, ending in `.md`). Paste Claude's reply and click **Commit changes**.
4. **Wait for the green check** on the **Actions** tab, usually a minute or two.
5. **Refresh your site.** Your project is there, at `/work/salt-flats`.

## The prompt

Use the copy button on the box below.

```text
I'm adding a project to my portfolio website, which is built with Astro.
Write the project file for me in EXACTLY the format at the bottom.

Rules:
- Use only facts from my notes. Don't invent anything.
- title, description, date, cover and coverAlt are required. Leave out any
  other line I haven't given you information for.
- description is one sentence for the project card.
- If I only give a year, use January 1 of that year for the date.
- Look at each image I've attached and write one sentence of alt text
  describing what's in it.
- Image paths must follow the pattern shown, using my exact filenames.
- Only include video if I give you a link. Convert it to the embed address:
  Vimeo: https://player.vimeo.com/video/NUMBER
  YouTube: https://www.youtube.com/embed/CODE
- Below the second --- line, write a few short paragraphs from my notes,
  in my voice.
- Reply with only the finished file, nothing else.

My images (already uploaded to src/assets/work/):
Cover: [salt-flats-cover.jpg]
Others: [salt-flats-01.jpg, salt-flats-02.jpg]

Video link: [paste a Vimeo or YouTube link, or write "none"]

My notes:
[title, year, your role, what it is, how you made it, where it was shown,
any links]

The format:
---
title: Project title
description: One sentence for the project card.
category: Photography
date: 2026-01-15
role: Photographer
cover: ../../assets/work/salt-flats-cover.jpg
coverAlt: One sentence describing the cover image.
video: https://player.vimeo.com/video/123456789
gallery:
  - image: ../../assets/work/salt-flats-01.jpg
    alt: One sentence describing this image.
    caption: Optional short caption.
links:
  - label: Link text
    url: https://example.com
---

A few short paragraphs about the project.
```

## Other handy changes

| To… | Do this |
|---|---|
| Hide a project for now | Add the line `draft: true` between its `---` lines |
| Change the order | Projects are sorted by `date`, newest first |
| Remove a project | Delete its `.md` file in `src/content/work` (and its images) |
| Change your name, tagline, email, links | Edit `src/site.config.ts` |
| Edit the About page | Edit `src/content/pages/about.md` |
| Change colors and fonts | The settings at the top of `src/styles/global.css` |

To edit a file, open it and click the **pencil** icon. When you're done, click **Commit changes**.

## If something goes wrong

A red ✗ on the Actions tab means the site didn't build. Your live site keeps showing the last version that worked, so nothing is broken for visitors.

- Click the failed run, then the red step, and copy the error message.
- Paste it into Claude along with your project file and ask what's wrong.
- The usual causes: a required line is missing, a field name is misspelled, or an image name in the file doesn't exactly match the uploaded file (capital letters count).
