****

## github pushing
    git add -u
    git commit -m 'deleted files'
    git add .
    git commit -m 'initials'
    git branch -M website
    git push -u -f origin website

## File Structure
|   ├── pages/
│   ├── index.js (Home)
│   ├── services.js
│   ├── about.js
│   ├── contact.js
│   └── blog/
│       └── [slug].js
├── components/
│   ├── Layout.js
│   ├── Navbar.js
│   ├── Footer.js
│   ├── ServiceCard.js
│   ├── Testimonial.js
│   └── CTA.js
├── public/
│   ├── images/ (all images)
│   └── favicon.ico
├── styles/
│   ├── globals.css
│   └── Home.module.css
└── next.config.js