# Advent calendar 2026

A small advent calendar on one web page: an old tree stump at night, with tiny doors, windows, lamps and footpaths, and the numbers 1 to 24 hidden among them.

Find the numbers and click them.
Number *x* can be opened from 00:00 on December *x*, Israel time; before that it isn't ready yet.
Each one opens a little surprise, and what has been opened stays open.

Made by Polina Z., 2026.

## Visiting the calendar

- It works in any modern browser, on a computer, a tablet or a phone. The page is taller than the screen, so scroll down.
- No registration is needed.
- Sound makes it nicer. Browsers only allow sound after the first click or tap on the page; the speaker button at the top right sets the volume of the music and of the sounds.
- Your progress is kept in your own browser (its local storage, not a cookie), so everything you have opened is still open when you come back or reload the page. Nothing is sent anywhere and there are no trackers. Another browser or another device has its own calendar, and a private (incognito) window forgets it when it is closed.

## What is in the folder

| File | What it is |
|---|---|
| `index.html` | The page itself. |
| `config.js` | All the settings: the numbers, their positions, pictures and sounds. |
| `images/` | The pictures. |
| `sounds/` | The music and the sounds. |
| `server.js` | Optional, not needed on GitHub Pages: a small Node.js server for one calendar shared by all visitors (`shared: true` in `config.js`). |
| `.nojekyll` | Tells GitHub Pages to serve the files exactly as they are. |

## Changing the pictures

Put your own picture into `images/` and write its file name in `config.js` instead of the old one (for example `picture: "images/day07.png"`).
PNG, WebP, SVG and animated GIF, WebP or APNG all work.
Draw pictures a little larger than they appear on the page, because they can be enlarged.

## Testing before December

Set `draftTools: true` in `config.js`.
A **Draft tools** button appears at the bottom right: there you can pretend that today is another date, show the coordinates of the place you click, and outline all the numbered objects.
What you open while pretending is kept apart from the real progress and stays after a reload, until you choose "the real date" again.
Set `draftTools: false` again before publishing.

## Publishing on GitHub Pages

1. Create a public repository named `username.github.io` (your own GitHub username).
2. Upload everything from this folder into it, keeping the `images` and `sounds` folders.
3. In **Settings → Pages**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, and save.
4. After a few minutes the calendar is at `https://username.github.io`.

To change something later, upload the changed file again; it goes live a few minutes after the commit.

## Credits

- Fonts from Google Fonts: Mountains of Christmas and Special Elite (Apache License 2.0), UnifrakturCook and Nunito (SIL Open Font License).
- Background music: a soft Christmas piano piece by clavier-music, from [Pixabay](https://pixabay.com), used under the Pixabay Content License (slowed down a little and faded in and out to loop).
- Other sounds: collected by the author or made by the page itself in the browser.

© 2026 Polina Z. All rights reserved for the drawings, the stories and the code.
The music and the fonts keep their own licences.
