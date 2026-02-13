# Changes added to this project

All changes are in your folder. Here’s where everything is:

## Indian farmer theme – background images

- **Home:** Farming/field image with dark overlay.
- **Hero:** Wheat/crop image behind the hero text.
- **Login/Signup:** Rural/fields image with overlay.

To change images: edit the `url(...)` in `App.css` (`.bg-farming-theme`, `.hero-bg::before`) and `pages/Auth.css` (`.auth-page::before`).

## New files

- **src/pages/Login.jsx** – Login page (Secure Login form)
- **src/pages/Signup.jsx** – Sign up page (Secure Sign Up form)
- **src/pages/Auth.css** – Styles for Login and Sign up pages

## Modified files

- **src/App.jsx** – Login/Signup flow, Get Started opens Sign up, hero text without boxes
- **src/App.css** – New theme: cyan/sky blue background (no green), updated navbar and UI colors

## Folder structure

```
project/
  src/
    App.jsx
    App.css
    main.jsx
    index.css
    pages/          ← open this folder
      Login.jsx
      Signup.jsx
      Auth.css
  CHANGES.md        ← this file
  package.json
  ...
```

**To see the files in Cursor:** In the left sidebar, expand **project** → **src** → **pages**. You should see `Login.jsx`, `Signup.jsx`, and `Auth.css`.

If you don’t see **pages**: right‑click on **src** in the sidebar and choose **Refresh**, or press **Ctrl+Shift+E** to focus the file explorer.
