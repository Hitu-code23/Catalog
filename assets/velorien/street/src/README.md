# Homepage street: a shop in seven days, then sunrise, then night again

Source for the 3D street scene on the homepage. The site itself only loads the built files one folder up
(`scene.js`, `street.js`, `street.css`, `day.css` and the `.webp` pictures).

- `mat.js`, `robot.js`, `scene.js`: the painted materials, the robot and the stall
- `engine.js`: what happens on each day, plus the paint, blur and glow passes
- `live.js`: picks a resolution the visitor's device can hold, or hands over to the pictures
- `ui.js`: scroll, captions, the sign you can type on, menu
- `cam.js`: cameras (hero, phone, ending), shared by the 3D and the pictures

`day.css` is the look of everything below the hero. It only applies to pages with `<body class="day">`.
`menu.webp` and `menu-phone.webp` (behind the full-screen menu) are this same scene on day 0 with the stall, robot and signs hidden and the camera tilted up.
There is one 3D canvas: `ui.js` moves it from the hero to the ending when the visitor gets there.

Rebuild:

    npm install three@0.188 esbuild
    npx esbuild engine.js --bundle --minify --format=esm --target=es2020 --define:XMAS=false --outfile=../scene.js
    npx esbuild ui.js --bundle --minify --format=iife --target=es2020 --outfile=../street.js

Christmas version (everything it loads is in `../xmas/`):

    npx esbuild engine.js --bundle --minify --format=esm --target=es2020 --define:XMAS=true --outfile=../xmas/scene.js
    npx esbuild xmas-page.js --bundle --minify --format=esm --target=es2020 --outfile=../xmas/page.js
    npx esbuild xmas-sound.js --bundle --minify --format=esm --target=es2020 --outfile=../xmas/sound.js

- `xmas.js`: snow, the snowman (his moods are `joy` and `fear` in `pose`, his eyes follow `st.mx`/`st.my`), Santa hat, the snowball. `party.js`: gift box, the robot being hit, the camel sleigh, fireworks
- `xmas-page.js`: taps, the gift pop-up (its offer is the `GIFT` block at the top), the "Save my shop" card, the countdown on the sign, snow in the menu
- `xmas-sound.js`: wind, bells and effects, made in the browser. Off until someone taps the speaker
- It is on until midnight before 2 January 2027 (Dubai). The date is in the small script at the top of `/index.html` (`Date.UTC(2027,0,1,20)`)
- To bring it back next December, put this in its place: `new Date().getUTCMonth()===11` (all of December, every year)
- `?xmas` forces it on and `?noxmas` forces it off, on any date
- Fireworks and the countdown run on 31 December and 1 January, Dubai time, every year the Christmas version is on. `?ny` shows them now with midnight 40 seconds away (`?ny=10` for 10)

After a change, raise the `?v=` number on `street.css`, `day.css` or `street.js` in `/index.html`.
Add `?stills` to the address to see the picture-only version.
