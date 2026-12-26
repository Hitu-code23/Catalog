# Velo, the mascot, live in 3D on the homepage

The site only loads the built file one folder up (`velo.js`, about 20 KB zipped, no library).

- `gl.js`: his shape, fur, eyes, the hole in the page, the shadow
- `main.js`: what he does: the entrance, sitting on cards, following the scroll, the message with WhatsApp, sounds

How it works

- First visit: he breaks out of the first screen right after the opening logo intro, then sits by the "Open my shop" button. Once per visit.
- The 3D street (`../street/`) starts building when he has landed, or as soon as the visitor scrolls (`window.__veloHold`).
- Visitors who asked their device for less motion get him sitting still, with no entrance. Devices with data saver or very little memory don't load him.
- Message text and the WhatsApp link are at the top of `main.js` (`WA`) and in `bub.innerHTML`.

Rebuild (run in this folder):

    (echo '(()=>{'; cat gl.js main.js; echo '})();') > /tmp/velo.js
    npx esbuild /tmp/velo.js --minify --target=es2021 --charset=utf8 --outfile=../velo.js

After a change, raise the `?v=` number on `velo.js` in `/index.html`.
