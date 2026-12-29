# Laura Snowball Ballet Coaching website

A one-page website: information about Laura's private ballet coaching and an enquiry form that emails her. This is the "level 1" version, with no booking system and no payments.

## What is in here

- `index.html` is the page itself.
- `css/style.css` is the look: colours, fonts, spacing and how the page rearranges itself on phones and computers.
- `js/site.js` runs the phone menu and the messages people see after sending the enquiry form.
- `fonts/` holds the two fonts, stored with the site so the page does not depend on Google Fonts. Cormorant Garamond is used for headings and Lato for everything else. Both are free to use under the SIL Open Font Licence (the licence files are in the same folder).
- `favicon.svg` is the small arch icon in the browser tab.
- `.nojekyll` is an empty file that tells GitHub Pages to publish the files exactly as they are.

Nothing needs installing or building. The site is the files as they are.

## Still to fill in

Everything shown on the page in square brackets with a pink highlight and dashed outline:

- Where Laura trained
- What happens in the first lesson and how long lessons are
- Laura's email address
- A real quote from a parent or pupil. The quote on the draft is made up and must not go live.
- Photographs: Laura coaching (for the arch at the top) and a portrait of Laura

Also check with Laura:

- The Royal Academy of Dance's public register of teachers lists a Laura Snowball in the UK as an RAD Registered Teacher. The draft says she is one, so confirm that listing is her.
- The wording of the coaching section and the paragraph about her is a first draft for her to change.

## Draft photos

Both photos on the draft are stand-ins, so we can see how the page looks with real pictures. Swap both before the site goes live:

- The arch at the top is a free example photo from Pexels, linked from Pexels' own servers rather than saved in this folder: [teacher and pupil in a white studio](https://www.pexels.com/photo/ballet-teacher-and-a-little-girl-student-7447308/). It is not of Laura.
- The round portrait is `images/laura.jpg`, a photo Laura sent for the draft. Replace it with the photo she chooses for the live site.

To swap a photo, put the new one in the `images` folder and change the matching `img` line in `index.html` to point at it.

## Design preview

The `preview` folder is a separate copy of the page for trying design changes without touching the page Laura sees. It uses the same wording, photos and fonts, plus `preview/preview.css`, which holds only the design changes. It opens at the same link with `/preview/` on the end.

If a change is wanted on the real page, copy it from `preview/preview.css` into `css/style.css`. If the wording on the main page changes while the preview is in use, make the same change in `preview/index.html`.

## Test copy on GitHub Pages

While the site is being drafted, the GitHub Pages link is the test copy to share with Laura. The enquiry form does not send from the test copy: it shows a message saying it is a preview instead.

## Going live on Netlify

1. Delete the line containing `noindex` near the top of `index.html`, so Google can list the site.
2. In Netlify, add a new site from this GitHub repository. No build settings are needed: publish the top folder as it is.
3. In Netlify, open Forms, find the form called "enquiry" and set up an email notification to Laura's address.
4. Add Laura's domain in Netlify's domain settings.
5. Send a test enquiry to check it arrives.
6. Make this GitHub repository private. Netlify can still publish from a private repository. The GitHub Pages test copy will switch off, and old versions of the files (including the draft photos) will no longer be visible to anyone else.
