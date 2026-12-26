# The cookie notice

Visitors in Europe are asked before Google Analytics starts. Everyone else never loads this folder.

- The rule is in the Analytics code in the `<head>` of every page. It looks at the clock setting of the visitor's device (Europe or not). Until a visitor in Europe accepts, Google Analytics is not loaded at all.
- `cookies.js`: the notice (English and Arabic) and the "Cookie choice" link at the bottom of the page.
- The answer is remembered for 6 months in that browser, then we ask again.
- On the homepage, Velo comes out of the screen after the visitor has answered.
- To see the notice from anywhere: open any page with `?cookies=show` at the end of the address.
- After a change to `cookies.js`, raise its `?v=` number in all pages.
- The privacy pages are `/privacy/` and `/ar/privacy/`. If a service is added to or removed from the website, update them and the date at the top.
- A visitor anywhere can say no from the privacy page, and Analytics then stays off for them too.
