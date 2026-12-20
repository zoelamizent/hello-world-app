# AmIzent Tech · Your Friendly Agent to Upskill

🌐 **Live site:** https://zoelamizent.github.io/hello-world-app/

An animated, single-page welcome site for **AmIzent Tech**. It greets visitors with
"Hi 👋 FRIENDS", introduces a friendly robot agent, and shows the AmIzent logo
beside it.

## ✨ Features

- **Animated hero**: a waving "Hi FRIENDS" greeting with gradient, shimmering text.
- **Typing effect**: "Level up in …" cycles through skills (AI & Agents, Cloud,
  Data Science, Web Development, Cyber Security).
- **Interactive robot agent**, drawn in SVG:
  - its eyes follow your mouse
  - it blinks, waves and floats
  - click it, or click **Meet your Agent**, and a speech bubble replies
- **Orbiting icons** (🧠 ☁️ 📊 💡) circle the agent.
- **AmIzent logo badge**: a glowing round badge that floats out of step with the
  robot.
- **Sticky menu**: About, Courses and Contact us links, with the logo in the
  right corner. It turns into a hamburger menu on phones and highlights the
  section you're reading.
- **About, Courses and Contact sections**: five course cards, plus a contact
  form that opens the visitor's email app with the message filled in.
- **Modern look**: dark theme, drifting gradient blobs, frosted-glass caption.
- **Responsive**: the layout stacks into one column on small screens.
- **Accessible**: animation turns off for visitors who choose reduced motion.

## 📁 Project structure

```
hello-world-app/
├── index.html              # Page markup: nav, hero text, robot SVG, logo badge
├── style.css               # Theme, layout, animations, responsive rules
├── app.js                  # Typing effect, eye tracking, speech bubble
├── assets/
│   └── amizent-logo.png    # AmIzent Tech Services logo (400×400)
└── README.md
```

## 🚀 Getting started

The site has no build step and no dependencies.

1. Clone the repository:
   ```bash
   git clone https://github.com/zoelamizent/hello-world-app.git
   cd hello-world-app
   ```
2. Open `index.html` in any modern browser. You can double-click it, or run:
   ```bash
   start index.html      # Windows
   open index.html       # macOS
   ```

To serve it locally instead, run `npx serve .` or `python -m http.server`.

## 🛠️ Tech stack

| Layer   | Used for                                               |
|---------|--------------------------------------------------------|
| HTML5   | Page structure and the inline SVG robot                |
| CSS3    | Grid and flexbox, keyframe animations, `backdrop-filter`, gradients |
| JavaScript (plain, no libraries) | Typing loop, mouse tracking, click interactions |
| Google Fonts | Poppins                                       |

## 🎨 Customising

- **Skills shown in the typing line**: edit the `skills` array in `app.js`.
- **Speech-bubble lines**: edit the `lines` array in `app.js`.
- **Colours**: change the CSS variables in `:root` at the top of `style.css`
  (`--violet`, `--cyan`, `--pink`).
- **Logo**: replace `assets/amizent-logo.png`. A square image works best.

## 📌 Roadmap

- [x] Link the **Start Upskilling** button to the courses section
- [ ] Set `CONTACT_EMAIL` in `app.js` so the contact form can send enquiries
- [x] Add the logo to the nav bar and use it as the favicon
- [x] Deploy with GitHub Pages

---

© AmIzent Tech Services
