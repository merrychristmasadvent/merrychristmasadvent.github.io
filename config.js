// =====================================================================
//  ADVENT CALENDAR SETTINGS: this is the only file you need to edit.
// =====================================================================
//
//  Positions are percentages of the wallpaper:
//    x = 0 is the left edge, x = 100 the right edge,
//    y = 0 is the top edge,  y = 100 the bottom edge.
//  Tip: open "Draft tools", tick "Show coordinates when I click", and click
//  anywhere on the wallpaper to read off the x and y of that spot.
//
//  Colours are written like "#ffb347" (any colour picker shows this code).
//  Pictures go in the "images" folder. Any format a browser shows works:
//  .png, .jpg, .webp, .svg, and animated .gif / .webp / .apng.
// =====================================================================

const CONFIG = {
  year: 2026,                    // number x opens on December x of this year...
  timeZone: "Asia/Jerusalem",    // ...according to the date in Israel

  title: "Advent calendar 2026",

  // The wallpaper at night, and the same picture as it looks when lit up.
  // Every light shows a circle of the lit picture, tinted in its own colour.
  // (If you only draw one wallpaper, leave backgroundLit as "" and the page
  //  uses the night picture for both.)
  background: "images/background.webp",
  backgroundLit: "images/background-lit.webp",
  // The same two pictures covered in snow. From snowDay on the scene is snowy: when that day is opened
  // a blizzard blows, the snowy pictures fade in, snow settles on the doors, windows and lamps,
  // and from then on snow falls over the whole page. Leave backgroundSnow out for no snow scene.
  backgroundSnow: "images/background-snow.webp",
  backgroundSnowLit: "images/background-snow-lit.webp",
  snowDay: 13,
  backgroundWidth: 2000,         // the size of your wallpaper in pixels
  backgroundHeight: 3500,        // (only the ratio width : height matters; a tall picture scrolls)

  // The night sky above the stump (its bottom edge joins the top of the wallpaper).
  // Leave it out to use images/sky.webp; set it to "" for a plain dark gradient.
  sky: "images/sky.webp",
  skyDecorations: true,          // every found day also hangs as a small ornament round the title in the sky
                                 // (its picture, or skyPicture: "images/..." on the day; a glass bauble if it has none)
  swaySound: "sounds/creak-small.mp3",   // the little creak when the pointer pushes an open door or shutter ("" for none)
  catSounds: ["sounds/meow1.mp3", "sounds/meow2.mp3"],   // the cats in the windows meow these in turn ([] = they purr instead)
  windSound: "sounds/wind.mp3",          // the blizzard on the snow day
  bellsSound: "sounds/sleigh-bells.mp3", // the bells of Santa's sleigh
  lampSound: "sounds/lamp-on.mp3",       // the click of a lamp or lantern switching on (lampSound on one object overrides it; "" for none)
  humSound: "sounds/lamp-hum.mp3",       // the little hum while a lamp flickers before it catches ("" for none)
  snow: true,                    // falling snow: before snowDay only in the sky (it fades out just above the stump), afterwards everywhere
  snowTo: 5.4,                   // where the snow fades out, in % of the wallpaper height (0 = top of the wallpaper)

  zoomOnOpen: false,             // true: zoom into the day's picture as soon as it is found

  // Sounds: door creaks, the music box, the cat, the fireplace. All are made by the
  // browser itself, so no files are needed. Visitors can switch them off with the
  // speaker button. Browsers only play sound after the first click on the page.
  sound: true,
  volume: 1,                     // 0.5 = half as loud
  // Quiet winter music in the background: a soft Christmas piano piece (from Pixabay, slowed down a little), looped.
  // It starts after the visitor's first click; the speaker button has sliders for the music and the sounds.
  // music: true plays soft chords made by the browser instead; music: false, no music.
  music: "sounds/winter-piano.mp3",
  musicVolume: 0.5,              // where the music slider starts (0 to 1)

  // Each visitor has their own calendar, kept in their own browser (true: one calendar shared by everyone,
  // which needs server.js running on the host).
  shared: false,

  // The line at the bottom of the page.
  author: "Polina Z.",
  soundCredits: "",              // e.g. where the recordings in sounds/ come from, if their licence asks you to say so

  // The letter quest: the greeting written on 24 December on the back of the letter (day 4), and which letter is on
  // the back of which picture ([letter, how many times it is in the greeting]). Days without a line have an empty back.
  quest: {
    message: "Merry Christmas and Happy New Year!",
    letterDay: 4,
    letters: {
      1: [["N", 2]],   2: [["Y", 3]],   3: [["M", 2]],   5: [["P", 2]],   6: [["H", 2]],
      7: [["R", 4]],  10: [["C", 1]],  12: [["E", 3]],  13: [["T", 1]],  14: [["W", 1]],
      16: [["A", 4]], 20: [["D", 1]],  21: [["S", 2]],  22: [["I", 1]],  24: [["!", 1]],
    },
  },

  draftTools: false,             // the "Draft tools" button for testing (true shows it); keep false on the live site

  // -------------------------------------------------------------------
  //  LIGHTS that are always on and are part of the wallpaper itself.
  //    x, y        centre of the light
  //    size        how far the light reaches (% of the wallpaper's width)
  //    color       colour of the light       intensity   0.3 (faint) to 1.2 (bright)
  //    bulb: true  also draw a tiny glowing bulb (for fairy lights)
  //  Every light flickers slowly, each at its own pace.
  // -------------------------------------------------------------------
  lights: [
    { x: 11.88, y: 92.79, size: 10.4, color: "#c8ffe4", intensity: 0.9 },
    { x: 10.77, y: 93.61, size: 8.1, color: "#c8ffe4", intensity: 0.9 },
    { x: 32.50, y: 97.70, size: 10.7, color: "#fff0c0", intensity: 0.9 },
    { x: 33.83, y: 98.71, size: 7.9, color: "#fff0c0", intensity: 0.9 },
    { x: 43.12, y: 93.15, size: 9.2, color: "#c8ffe4", intensity: 0.9 },
    { x: 43.27, y: 93.18, size: 8.2, color: "#c8ffe4", intensity: 0.9 },
    { x: 55.00, y: 92.80, size: 9.3, color: "#c8ffe4", intensity: 0.9 },
    { x: 53.73, y: 93.46, size: 7.1, color: "#c8ffe4", intensity: 0.9 },
    { x: 73.75, y: 98.02, size: 9.9, color: "#ffe2c8", intensity: 0.9 },
    { x: 73.52, y: 99.07, size: 7.4, color: "#ffe2c8", intensity: 0.9 },
    { x: 91.88, y: 93.01, size: 10.0, color: "#c8ffe4", intensity: 0.9 },
    { x: 93.73, y: 93.47, size: 7.5, color: "#c8ffe4", intensity: 0.9 },
    { x: 2.50, y: 97.99, size: 9.8, color: "#fff0c0", intensity: 0.9 },
    { x: 3.64, y: 98.43, size: 8.6, color: "#fff0c0", intensity: 0.9 },
    { x: 71.88, y: 91.92, size: 10.7, color: "#c8ffe4", intensity: 0.9 },
    { x: 71.86, y: 92.55, size: 7.6, color: "#c8ffe4", intensity: 0.9 },

  ],

  // -------------------------------------------------------------------
  //  GARLANDS, drawn on the page so they can sway when the pointer brushes past.
  //    from, to    where the two ends hang      sag   how far the middle droops (% of the height)
  //    style       "fairy" (small warm lights), "c9" (coloured bulbs), "globes" (big glowing balls),
  //                "mixed" (glass baubles, stars and lights)        colors: optional list of colours
  //    front: true hangs it in front of the characters (the garlands on the lamps at the very bottom)
  // -------------------------------------------------------------------
  // Pieces of the picture that are in front of the characters (the top of the stair's banister).
  // clip: the outline of the piece (an SVG path, in fractions of its box x, y, width, height); what is shown there is the
  // wallpaper itself, lit by the same lamps, so the piece cannot be told from the rest (snowClip: its outline with snow on it).
  // Or image / snowImage: a transparent picture of your own, drawn over the characters as it is.
  overlays: [
    { clip: "M0.3781,0.5000 L0.3641,0.4873 L0.3641,0.4052 L0.4155,0.3606 L0.4924,0.3027 L0.4924,0.3524 L0.4799,0.3626 L0.4765,0.3730 L0.4799,0.3834 L0.4924,0.3936 L0.4924,0.4989 L0.5517,0.4989 L0.5517,0.3936 L0.5641,0.3834 L0.5676,0.3730 L0.5641,0.3626 L0.5517,0.3524 L0.5517,0.2630 L0.6395,0.2098 L0.7158,0.1674 L0.7158,0.2296 L0.7033,0.2398 L0.6998,0.2501 L0.7033,0.2605 L0.7158,0.2707 L0.7158,0.3761 L0.7750,0.3761 L0.7750,0.2707 L0.7875,0.2605 L0.7910,0.2501 L0.7875,0.2398 L0.7750,0.2296 L0.7750,0.1367 L0.9113,0.0670 L0.9157,0.0585 L0.9121,0.0500 L0.9010,0.0426 L0.8842,0.0377 L0.8540,0.0362 L0.8350,0.0394 L0.8234,0.0437 L0.6300,0.1417 L0.5186,0.2048 L0.4154,0.2706 L0.3518,0.3169 L0.2680,0.3874 L0.2192,0.4367 L0.1783,0.4864 L0.1446,0.5369 L0.1192,0.5881 L0.1022,0.6396 L0.0843,0.7430 L0.0912,0.7534 L0.1101,0.7615 L0.1101,0.7816 L0.0976,0.7918 L0.0941,0.8021 L0.0976,0.8125 L0.1101,0.8227 L0.1101,0.9281 L0.1693,0.9281 L0.1693,0.8227 L0.1818,0.8125 L0.1853,0.8021 L0.1818,0.7918 L0.1693,0.7816 L0.1693,0.7598 L0.1728,0.7585 L0.1728,0.7781 L0.2320,0.7781 L0.2320,0.6727 L0.2445,0.6625 L0.2480,0.6522 L0.2445,0.6418 L0.2320,0.6316 L0.2320,0.5748 L0.2616,0.5233 L0.3048,0.4668 L0.3048,0.4873 L0.2924,0.4975 L0.2889,0.5079 L0.2924,0.5183 L0.3048,0.5285 L0.3048,0.6338 L0.3641,0.6338 L0.3641,0.5285 L0.3781,0.5158Z",
      snowClip: "M0.8235,0.0355 L0.6055,0.1476 L0.4976,0.2109 L0.4299,0.2551 L0.3669,0.3009 L0.3095,0.3477 L0.2582,0.3956 L0.1978,0.4614 L0.1605,0.5115 L0.1309,0.5624 L0.1099,0.6130 L0.0970,0.6648 L0.0843,0.7430 L0.0912,0.7534 L0.1101,0.7615 L0.1101,0.7816 L0.0976,0.7918 L0.0941,0.8021 L0.0976,0.8125 L0.1101,0.8227 L0.1101,0.9281 L0.1693,0.9281 L0.1693,0.8227 L0.1818,0.8125 L0.1853,0.8021 L0.1818,0.7918 L0.1693,0.7816 L0.1693,0.7598 L0.1728,0.7585 L0.1728,0.7781 L0.2320,0.7781 L0.2320,0.6727 L0.2445,0.6625 L0.2480,0.6522 L0.2445,0.6418 L0.2320,0.6316 L0.2320,0.5748 L0.2616,0.5233 L0.2970,0.4759 L0.3048,0.4668 L0.3048,0.4873 L0.2924,0.4975 L0.2889,0.5079 L0.2924,0.5183 L0.3048,0.5285 L0.3048,0.6338 L0.3641,0.6338 L0.3641,0.5285 L0.3766,0.5183 L0.3800,0.5079 L0.3766,0.4975 L0.3641,0.4873 L0.3641,0.4052 L0.4155,0.3606 L0.4924,0.3027 L0.4924,0.3524 L0.4799,0.3626 L0.4765,0.3730 L0.4799,0.3834 L0.4924,0.3936 L0.4924,0.4989 L0.5517,0.4989 L0.5517,0.3936 L0.5641,0.3834 L0.5676,0.3730 L0.5641,0.3626 L0.5517,0.3524 L0.5517,0.2630 L0.6395,0.2098 L0.7158,0.1674 L0.7158,0.2296 L0.7033,0.2398 L0.6998,0.2501 L0.7033,0.2605 L0.7158,0.2707 L0.7158,0.3761 L0.7750,0.3761 L0.7750,0.2707 L0.7875,0.2605 L0.7910,0.2501 L0.7875,0.2398 L0.7750,0.2296 L0.7750,0.1367 L0.9063,0.0708 L0.9157,0.0585 L0.9121,0.0500 L0.8980,0.0414 L0.8947,0.0319 L0.8805,0.0256 L0.8639,0.0237 L0.8504,0.0248Z",
      x: 26.89, y: 77.45, width: 5.49, height: 7.37 },
  ],

  garlands: [
    { from: [3.75, 8.02], to: [20.62, 7.88], sag: 1.57, style: "fairy" },
    { from: [20.62, 7.88], to: [37.50, 6.95], sag: 1.57, style: "fairy" },
    { from: [37.50, 6.95], to: [54.37, 5.13], sag: 1.57, style: "fairy" },
    { from: [54.37, 5.13], to: [71.25, 4.54], sag: 1.57, style: "fairy" },
    { from: [71.25, 4.54], to: [88.12, 6.46], sag: 1.57, style: "fairy" },
    { from: [88.12, 6.46], to: [97.50, 5.91], sag: 1.57, style: "fairy" },
    { from: [11.88, 21.06], to: [22.81, 22.79], sag: 0.79, style: "c9" },
    { from: [22.81, 22.79], to: [33.75, 20.76], sag: 0.79, style: "c9" },
    { from: [34.06, 20.48], to: [42.00, 24.30], sag: 1.43, style: "fairy" },
    { from: [18.12, 39.61], to: [27.50, 41.98], sag: 0.79, style: "globes" },
    { from: [27.50, 41.98], to: [36.88, 41.21], sag: 0.79, style: "globes" },
    { from: [36.88, 41.21], to: [45.94, 38.65], sag: 0.79, style: "globes" },
    { from: [58.75, 40.76], to: [70.62, 42.04], sag: 0.86, style: "mixed" },
    { from: [70.62, 42.04], to: [82.50, 41.32], sag: 0.86, style: "mixed" },
    { from: [86.75, 21.28], to: [93.00, 21.28], sag: 0.29, style: "fairy" },
    { from: [35.00, 73.63], to: [51.94, 63.85], sag: 1.07, style: "globes" },
    { from: [57.06, 63.85], to: [61.88, 73.18], sag: 1.07, style: "globes" },
    { from: [5.00, 60.59], to: [18.75, 62.46], sag: 0.79, style: "c9" },
    { from: [18.75, 62.46], to: [32.50, 61.41], sag: 0.79, style: "c9" },
    { from: [73.75, 55.88], to: [83.75, 57.58], sag: 0.71, style: "fairy" },
    { from: [83.75, 57.58], to: [93.75, 55.65], sag: 0.71, style: "fairy" },
    { from: [68.12, 81.52], to: [81.25, 82.78], sag: 0.79, style: "mixed" },
    { from: [81.25, 82.78], to: [94.38, 81.01], sag: 0.79, style: "mixed" },
    { from: [-5.62, 85.60], to: [15.62, 86.67], sag: 2.07, style: "fairy", front: true },
    { from: [15.62, 86.67], to: [53.12, 86.67], sag: 2.07, style: "fairy", front: true },
    { from: [53.12, 86.67], to: [84.38, 86.67], sag: 2.07, style: "fairy", front: true },
    { from: [84.38, 86.67], to: [105.62, 85.60], sag: 2.07, style: "fairy", front: true },
  ],

  // -------------------------------------------------------------------
  //  DECORATION: lamps and windows that are always lit and have no number.
  //  Same settings as the numbered objects below. front: true puts it in front of the characters.
  // -------------------------------------------------------------------
  decor: [
    { kind: "lamp", x: 53.12, y: 21.65, size: 4.75, style: "crook", flip: true, color: "#b08a3a", light: "#fff1cf", intensity: 1.10 },
    { kind: "lamp", x: 78.75, y: 52.51, size: 3.00, style: "lantern", color: "#1d1a17", light: "#ffb347", litBy: 12 },
    { kind: "lamp", x: 87.50, y: 78.06, size: 2.88, style: "globe", color: "#3d6b5a", light: "#ffd27a", intensity: 0.95 },
    { kind: "lamp", x: 6.25, y: 57.21, size: 4.75, style: "crook", color: "#3d6b5a", light: "#ff9a4a" },
    { kind: "lamp", x: 35.00, y: 76.42, size: 2.88, style: "lantern", color: "#b08a3a", light: "#ffe0a0", intensity: 0.95 },
    { kind: "lamp", x: 15.62, y: 92.50, size: 6.00, style: "lantern", color: "#1d1a17", light: "#ffcf8a", intensity: 0.62, front: true },
    { kind: "lamp", x: 53.12, y: 92.50, size: 6.00, style: "lantern", color: "#1d1a17", light: "#ffcf8a", intensity: 0.62, front: true },
    { kind: "lamp", x: 84.38, y: 92.50, size: 6.00, style: "lantern", color: "#1d1a17", light: "#ffcf8a", intensity: 0.62, front: true },
    { kind: "lantern", x: 40.00, y: 87.88, size: 2.75, style: "classic", color: "#6a4a2a", light: "#ffc878", intensity: 0.95 },
    { kind: "window", x: 63.12, y: 29.29, size: 3.75, shape: "round", color: "#c8642a", inside: "curtains", fabric: "#3e6b9e", item: "plant", light: "#ffcf80" },
    { kind: "window", x: 6.88, y: 47.14, size: 4.12, shape: "arch", color: "#2f7f7a", inside: "curtains", fabric: "#e0b04a", item: "candle", light: "#ffb860" },
    { kind: "window", x: 67.50, y: 51.43, size: 5.25, shape: "oval", color: "#d0a03a", inside: "curtains", fabric: "#8e2b3a", item: "cat2", light: "#ffd9a0" },
    { kind: "window", x: 54.50, y: 62.57, size: 4.62, shape: "gothic", color: "#3e6b45", inside: "curtains", fabric: "#efe2c4", item: "candle", light: "#ffc070" },
  ],

  // -------------------------------------------------------------------
  //  THE 24 NUMBERS. Each number sits on a little object, and something
  //  happens to that object when the number is found:
  //    kind: "door"     the door swings open and warm light shines out
  //    kind: "window"   the curtains part / the shutters open / the blind
  //                     rolls up, and the light comes on inside
  //    kind: "lamp"     the street lamp lights up
  //    kind: "lantern"  the hanging lantern lights up
  //    kind: "mailbox"  the flag goes up and a letter peeks out
  //
  //  Settings for every object:
  //    day        which number (1 to 24)
  //    x, y       centre of the object       size   its width (% of the wallpaper's width)
  //    color      door colour / window frame colour / lamp metal colour / mailbox colour
  //    light      colour of its light once it is on      intensity   0.3 to 1.2
  //    picture    the picture that appears when found ("" = no picture); click it to zoom in
  //    picX/picY  where it goes, picWidth its width (% of the wallpaper's width)
  //    anchor     how picX/picY are read:
  //                 "stand"  (picX, picY) is where it stands: the middle of its bottom edge
  //                 "hang"   (picX, picY) is the hook; it hangs below on a short string
  //                 "top"    (picX, picY) is the middle of its top edge (e.g. a garland over a window)
  //                 "center" (picX, picY) is its centre (e.g. a wreath around a round window)
  //    caption    optional text shown under the zoomed picture ("" = none)
  //
  //  Doors:    style: "round", "pointed", "tall", "window" (with a little round window),
  //                   "straps" (iron bands), "circle" (round door), "grand" (with a wreath)
  //            hinge: "right" to open the other way (all doors open outwards)
  //            room: what is inside: "hearth" (dark room lit by a fire, with books), "fireplace", "books", "kitchen",
  //                  "stairs", "armchair", "bed", "clock", "tree", "table"
  //  Windows:  shape: "round", "oval", "arch", "gothic", "square"
  //            inside: "curtains", "shutters" or "blind"     fabric: colour of curtains / shutters / blind
  //            item: what you see on the sill once lit: "cat", "plant", "candle" or ""
  //            bars: "none" for a window without glazing bars
  //  Lamps:    style: "crook", "lantern", "globe", "double", "mushroom"    flip: true to face the other way
  //  Lanterns: style: "classic" or "onion"
  //
  //  Stories (little animations that play once and then stay):
  //    story: { type: "santa", stand: [x, y] }       Santa comes out, waves, closes the door, bows
  //    story: { type: "pipe", seat: [x, y] }         the old forest man comes out and sits in his chair with his pipe
  //    story: { type: "gnome", path: [[x, y], ...], moves: ["walk", "climb", ...], enter: 18 }
  //                                                  the gnome walks along the path and goes into door 18
  //    story: { type: "santa", stand: [x, y], stairs: [[x, y], ...], road: y, seat: x }
  //                                                  Santa comes out, waves, bows, walks down the stair (the list of
  //                                                  points his feet go through) and drives off in a sleigh along the
  //                                                  path at height "road", stopping where "seat" is. Without stairs he stays.
  //    story: { type: "ballerina", pause: 1, turns: 2 }   a dancer turns in the window to a music box, after the curtains open
  //                                                  (optional: duration: 5.2 seconds, music: "sounds/musicbox.mp3")
  //    story: { type: "cat" }                        the cat in the window comes alive and purrs when you point at it
  //                                                  (add sound: "sounds/purr.mp3" to use your own recording)
  //
  //  Sounds:
  //    hoverSound: "fire"        crackling logs while the pointer is over the object, once it is found
  //                              (or your own looping file: hoverSound: "sounds/fire.mp3")
  //    openSound: "sounds/x.mp3" your own sound when it opens; doors creak by themselves, openSound: false for silence
  //    flicker: true             make an ordinary window or door flicker (they shine steadily otherwise)
  //    openRate: 1.1             play the door's creak a little higher (above 1) or lower (below 1)
  //    closeSound: "sounds/x.mp3" the sound when a story shuts the door again (door 18 when the gnome goes in)
  //    candleOnly: true          a window with a candle stays dark inside, lit only by the candle
  //    shadow: 0.5               how much the top of a door is in shadow (0 none ... 1 very dark)
  //  Clicking a found story object again replays a little part of it.
  //
  //  Number plates: plate: "wood", "woodDark", "brass", "slate", "tag" or "copper" (otherwise each day gets one),
  //                 tilt: how many degrees the plate leans (otherwise each one leans a little differently)
  //
  //  Optional, if you draw an object yourself:
  //    closedImage: "images/door7-closed.png", openImage: "images/door7-open.gif"
  //        replaces the built-in drawing; the page fades from one to the other
  //    numberX, numberY       put the number plate somewhere else
  //    lightX, lightY, lightSize    where its light shines from once found
  // -------------------------------------------------------------------
  days: [
    { day:  1, kind: "door", x: 19.88, y: 16.12, size: 8.50, style: "pointed", color: "#c8642a", light: "#ffb05a", hoverSound: "sounds/fire.mp3", openSound: "sounds/creak2.mp3",
      picture: "images/day01.svg", picX: 25.62, picY: 15.36, picWidth: 2.62, anchor: "hang", caption: "" },
    { day:  2, kind: "window", x: 9.38, y: 31.43, size: 6.50, shape: "round", color: "#2f7f7a", inside: "curtains", fabric: "#d86a7a", item: "cat", light: "#ffcf80",
      picture: "images/day02.svg", picX: 9.38, picY: 31.43, picWidth: 9.38, anchor: "center", caption: "" },
    { day:  3, kind: "lamp", x: 38.75, y: 35.93, size: 5.00, style: "crook", color: "#1d1a17", light: "#ffb347",
      picture: "images/day03.svg", picX: 38.42, picY: 33.31, picWidth: 3.00, anchor: "hang", caption: "" },
    { day:  4, kind: "mailbox", x: 29.38, y: 59.41, size: 5.38, color: "#3e5f86",
      picture: "images/day04.svg", picX: 26.56, picY: 62.44, picWidth: 3.12, anchor: "stand", caption: "" },
    { day:  5, kind: "window", x: 50.00, y: 11.43, size: 6.88, shape: "square", color: "#d0a03a", inside: "shutters", fabric: "#3e6b45", item: "candle", light: "#ffb860", candleOnly: true, numberX: 50.00, numberY: 8.29,
      picture: "images/day05.svg", picX: 50.00, picY: 13.53, picWidth: 7.67, anchor: "top", caption: "" },
    { day:  6, kind: "door", x: 28.12, y: 34.50, size: 7.12, style: "round", color: "#b8322c", light: "#ffc46a", openSound: "sounds/creak1.mp3",
      story: {type: "tea"},
      picture: "images/day06.svg", picX: 35.00, picY: 40.17, picWidth: 5.00, anchor: "stand", caption: "" },
    { day:  7, kind: "lamp", x: 73.75, y: 37.67, size: 3.12, style: "lantern", color: "#3d6b5a", light: "#ffd27a", intensity: 0.95,
      picture: "images/day07.svg", picX: 74.90, picY: 37.20, picWidth: 2.38, anchor: "hang", caption: "" },
    { day:  8, kind: "window", x: 10.62, y: 11.79, size: 5.62, shape: "oval", color: "#8e2b3a", inside: "none", fabric: "#efe2c4", item: "", light: "#ffd9a0", frost: true, noLight: true,
      picture: "images/day08.svg", picX: 10.62, picY: 10.03, picWidth: 5.75, anchor: "stand", caption: "" },
    { day:  9, kind: "door", x: 71.88, y: 16.62, size: 7.50, style: "window", color: "#3e6b9e", light: "#9ad8ff", openSound: "sounds/creak3.mp3",
      story: {type: "gnome", path: [[71.88, 20.0], [76.62, 21.6], [77.44, 22.06], [78.94, 42.32], [69.38, 41.34]], moves: ["walk", "turn", "climb", "walk"], enter: 18},
      picture: "", caption: "" },
    { day: 10, kind: "lantern", x: 47.50, y: 29.94, size: 4.00, style: "classic", color: "#b08a3a", light: "#ffc061", intensity: 1.10,
      picture: "images/day10.svg", picX: 47.50, picY: 31.60, picWidth: 2.88, anchor: "hang", caption: "" },
    { day: 11, kind: "window", x: 91.25, y: 11.07, size: 6.50, shape: "arch", color: "#2f5a9e", inside: "curtains", fabric: "#e0b04a", item: "", bars: "none", light: "#ffc070", dancerScale: 1.192,
      story: {type: "ballerina", pause: 1, turns: 2, duration: 5.0, music: "sounds/musicbox.mp3"},
      picture: "", caption: "" },
    { day: 12, kind: "door", x: 87.81, y: 52.05, size: 4.62, style: "tall", hinge: "right", color: "#8e2b3a", light: "#ff9a5a", openSound: "sounds/creak4.mp3",
      story: {type: "elf", stand: [81.0, 56.5]},
      picture: "images/day12.svg", picX: 92.38, picY: 55.71, picWidth: 3.50, anchor: "stand", caption: "" },
    { day: 13, kind: "window", x: 54.37, y: 32.14, size: 5.00, shape: "round", color: "#d06a4a", inside: "blind", fabric: "#f2e6c8", item: "plant", light: "#ff9f6a",
      picture: "images/day13.svg", picX: 54.37, picY: 32.14, picWidth: 4.25, anchor: "center", caption: "" },
    { day: 14, kind: "lamp", x: 61.88, y: 75.80, size: 3.12, style: "globe", color: "#b08a3a", light: "#fff0d0", intensity: 1.10,
      picture: "images/day14.svg", picX: 66.12, picY: 79.47, picWidth: 8.00, anchor: "stand", caption: "" },
    { day: 15, kind: "door", x: 14.37, y: 56.95, size: 8.00, style: "circle", color: "#3f6a4a", light: "#ffcf7a", openSound: "sounds/creak1.mp3",
      story: {type: "pipe", seat: [22.81, 61.37]},
      picture: "", caption: "" },
    { day: 16, kind: "lamp", x: 28.75, y: 18.79, size: 3.75, style: "mushroom", color: "#b8322c", light: "#ffb0a0", intensity: 0.85,
      picture: "images/day16.svg", picX: 24.69, picY: 22.10, picWidth: 3.50, anchor: "stand", caption: "" },
    { day: 17, kind: "window", x: 40.62, y: 50.36, size: 7.50, shape: "square", color: "#1f3d27", inside: "shutters", fabric: "#b8322c", item: "cat", light: "#ffd27a", tree: true,
      story: {type: "cat"},
      picture: "", caption: "" },
    { day: 18, kind: "door", x: 66.25, y: 36.50, size: 7.38, style: "straps", color: "#b98a3a", light: "#ffb870", intensity: 0.70, roomDim: 0.38, openSound: "sounds/creak2.mp3", closeSound: "sounds/door-close.mp3",
      picture: "images/day18.svg", picX: 71.25, picY: 41.70, picWidth: 4.50, anchor: "stand", caption: "" },
    { day: 19, kind: "lantern", x: 61.88, y: 46.28, size: 4.00, style: "onion", color: "#9a5a32", light: "#ff8f5a",
      story: {type: "owl", "hole": [54.75, 45.07, 1.62, 1.36]},
      picture: "images/day19.svg", picX: 61.88, picY: 48.17, picWidth: 3.12, anchor: "hang", caption: "" },
    { day: 20, kind: "window", x: 93.38, y: 32.14, size: 6.12, shape: "arch", color: "#6e1a1e", inside: "curtains", fabric: "#b8322c", item: "gingercat", light: "#ffe2b0", intensity: 0.45, dimRoom: true,
      picture: "images/day20.svg", picX: 96.88, picY: 34.43, picWidth: 3.50, anchor: "stand", caption: "" },
    { day: 21, kind: "door", x: 76.62, y: 76.81, size: 6.88, style: "round", hinge: "right", color: "#6b3a5a", light: "#ffa868", openSound: "sounds/creak3.mp3",
      picture: "images/day21.svg", picX: 71.56, picY: 82.33, picWidth: 6.00, anchor: "stand", caption: "" },
    { day: 22, kind: "lamp", x: 85.00, y: 17.59, size: 5.88, style: "double", color: "#1d1a17", light: "#ff9a4a",
      story: {type: "lampdance", "order": [22, 16, 7, 3, 14], "start": {"14": 5600}, "carry": [3, 7, 22], "hops": {"22": [[81.25, 41.26], [83.12, 56.68], [81.88, 82.39], [77.19, 94.84]], "7": [[76.88, 56.87], [91.88, 81.45], [97.5, 94.5]], "14": [[63.12, 94.89]], "3": [[26.25, 62.69], [20.62, 94.87]], "16": [[20.62, 39.41], [9.38, 60.85], [5.31, 94.84]]}},
      picture: "images/day22.svg", picX: 85.00, picY: 15.48, picWidth: 2.88, anchor: "stand", caption: "" },
    { day: 23, kind: "window", x: 14.37, y: 71.29, size: 5.25, shape: "long", color: "#2b1d14", inside: "curtains", fabric: "#4a0a16", item: "", light: "#ffb070", balcony: true,
      story: {type: "dance"},
      picture: "images/day23.svg", picX: 20.00, picY: 68.93, picWidth: 3.50, anchor: "hang", caption: "" },
    { day: 24, kind: "door", x: 50.00, y: 74.72, size: 9.50, style: "grand", hinge: "right", color: "#9fb1c2", light: "#ffd27a", openSound: "sounds/creak4.mp3", shadow: .7,
      story: {type: "santa", stand: [50.0, 81.4], stairs: [[34.25, 80.08], [32.5, 78.71], [30.61, 79.68], [28.69, 80.65], [27.08, 81.75], [25.95, 82.96], [25.41, 84.23], [25.52, 85.52], [26.28, 86.78], [27.59, 87.96], [29.33, 89.01], [31.31, 89.92], [33.34, 90.73], [35.38, 91.54], [37.41, 92.34], [39.44, 93.15], [41.48, 93.96], [43.51, 94.76], [45.55, 95.57]], road: 97.86, seat: 47.06, "railStep": 4},
      picture: "images/day24.svg", picX: 40.31, picY: 81.38, picWidth: 8.25, anchor: "stand", caption: "" },
  ],
};

// (leave this line alone: it lets server.js read the same settings)
if (typeof module !== "undefined") module.exports = CONFIG;
