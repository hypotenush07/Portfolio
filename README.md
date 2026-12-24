# Portfolio
Needs Node.js 20.19+ or 22.12+.

    npm install
    npm run dev      # preview while editing
    npm run build    # output in dist/

## Before publishing
1. Get a free key at web3forms.com and set `web3formsKey` in `src/data/content.js`, then send a test message.
2. Resume: add `public/resume.pdf`, then set `resume: "resume.pdf"`.
3. Photos: add to `public/images/`, then set `photo`, `agrishare.image`, `workshop.image`.
4. After deploying, add `og:url` and `og:image` tags in `index.html`.
