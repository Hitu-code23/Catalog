# Homepage hero: a shop in seven days

Source for the 3D street scene on the homepage. The site itself only loads the built files one folder up
(`scene.js`, `street.js`, `street.css` and the `day*.webp` pictures).

- `mat.js`, `robot.js`, `scene.js`: the painted materials, the robot and the stall
- `engine.js`: what happens on each day, plus the paint, blur and glow passes
- `live.js`: picks a resolution the visitor's device can hold, or hands over to the pictures
- `ui.js`: scroll, captions, the sign you can type on, menu
- `cam.js`: camera, shared by the 3D and the pictures

Rebuild:

    npm install three@0.188 esbuild
    npx esbuild engine.js --bundle --minify --format=esm --target=es2020 --outfile=../scene.js
    npx esbuild ui.js --bundle --minify --format=iife --target=es2020 --outfile=../street.js

After a rebuild, raise `?v=1` on `street.css` and `street.js` in `/index.html`.
Add `?stills` to the address to see the picture-only version.
