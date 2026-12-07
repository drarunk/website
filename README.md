# Dr. Arun Kumar — Academic Website

This is a static website: plain HTML, CSS and JavaScript files. There is nothing to install or build.

- **To view it on your computer:** double-click `index.html`.
- **To edit it:** open the files in any text editor (Notepad works; [VS Code](https://code.visualstudio.com/) is easier). Save, then refresh the browser.

---

## What's in the folder

| File / folder | What it is |
|---|---|
| `index.html` | The main page. All text on the site lives here, except the publications. |
| `publications.js` | The list of publications. The page sorts them newest first. |
| `style.css` | Colours, fonts and layout. |
| `script.js` | Draws the publication list. You don't need to edit it. |
| `stochastic-sample-paths.html` | Poisson process, Brownian motion and fractional Brownian motion simulators. |
| `binomial-option-pricing.html` | Binomial option pricing calculator (u and d entered directly). |
| `crr-option-pricing.html` | Cox–Ross–Rubinstein binomial calculator (u and d computed from σ). |
| `black-scholes.html` | Black–Scholes option prices and Greeks. |
| `assets/` | Photos and the CV (PDF). |

---

## Common edits

### Add a publication
Open `publications.js` and copy an existing entry, including the `{ }` and the comma after it:

```js
  {
    year: "2026",
    title: "Title of the paper",
    authors: "A Kumar, B Coauthor",
    venue: "Journal Name 12 (3), 45-67",
    link: "https://doi.org/..."
  },
```

You can paste it anywhere in the list, because the page sorts by year automatically.
To hide a paper without deleting it, add `hide: true,` inside its braces.

> If the page says **"Publications could not be loaded"**, the file has a typing error. Usually a comma or quote mark is missing. Check the entry you edited last.

### Replace the CV
Save the new CV as `assets/CV.pdf`, replacing the old file. Keep the same file name.

### Add or move a team member
In `index.html`, find the **Team** section. Each person is one `<li> … </li>` block.

1. Copy a whole block and paste it where the person should appear (under *Current Scholars* or *Former Students*).
2. Change the name, designation, department, institute, email and research interests.
3. Put the email address in **both** places on the email line:
   ```html
   <a href="mailto:name@iitrpr.ac.in">name@iitrpr.ac.in</a>
   ```
4. Add their photo to `assets/` and update the `src="assets/…"` and `alt="Photo of …"` parts.

When a scholar graduates, cut their block out of *Current Scholars*, paste it under *Former Students*, and add the thesis date and their new position.

### Add a photo
- Use a **.jpg** that is roughly square and about **300 × 300 pixels**. A large photo makes the page slow to load.
- Use a lowercase file name with no spaces, e.g. `firstname-lastname.jpg`.

### Add a talk, course or duty
In `index.html`, find the relevant section (*Teaching*, *Administrative Duties* or *Interactions*). Copy one `<li> … </li>` line and edit it. Talks are listed newest first.

### Update the "last updated" date
At the bottom of `index.html`, look for `last updated — December 2026` and change it.

### Add a calculator button
In `index.html`, find `<div class="calc-buttons">` near the top. Copy one `<a class="calc-btn" …>` line and change the file name and label. The buttons fill two rows, column by column.

### Change colours or fonts
Open `style.css`. The colours and fonts are set in the `:root { … }` block at the top.

---

## Putting the site online

Upload the **whole folder** and keep its structure, so `index.html` and `assets/` stay side by side. Any of these work:

- **IIT Ropar web server:** give the folder to the institute's web/IT team.
- **GitHub Pages / Netlify / Cloudflare Pages:** free static hosting. With Netlify you can drag the folder onto app.netlify.com/drop.

After updating files, upload the changed files again. The site needs no database or server software.

---

## Notes
- Fonts load from Google Fonts. Without an internet connection the site still works but uses a fallback font.
- The calculators run entirely in the visitor's browser. No data is sent anywhere.
