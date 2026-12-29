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

Everything shown on the page in square brackets with a soft pink highlight:

- Laura's qualification and where she trained
- Two or three sentences about Laura
- A quote from a parent or former pupil
- How a first session works, how long sessions last and where they take place
- Laura's email address and phone number
- Photographs: Laura coaching (for the arch at the top) and a portrait of Laura

## Example photos

The two photos on the draft are free example photos from Pexels, so we can see how the page looks with real pictures. They are linked from Pexels' own servers rather than saved in this folder. They are not of Laura, so they must be swapped for her own photos before the site goes live:

- The arch at the top: [teacher and pupil in a white studio](https://www.pexels.com/photo/ballet-teacher-and-a-little-girl-student-7447308/)
- The round portrait: [woman in a white shirt](https://www.pexels.com/photo/woman-in-white-button-up-shirt-9385076/)

To swap them, put Laura's photos in a new `images` folder and change the two `img` lines in `index.html` to point at them.

## Test copy on GitHub Pages

While the site is being drafted, the GitHub Pages link is the test copy to share with Laura. The enquiry form does not send from the test copy: it shows a message saying it is a preview instead.

## Going live on Netlify

1. Delete the line containing `noindex` near the top of `index.html`, so Google can list the site.
2. In Netlify, add a new site from this GitHub repository. No build settings are needed: publish the top folder as it is.
3. In Netlify, open Forms, find the form called "enquiry" and set up an email notification to Laura's address.
4. Add Laura's domain in Netlify's domain settings.
5. Send a test enquiry to check it arrives.
