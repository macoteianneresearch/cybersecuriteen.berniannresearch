
# CyberSecuriTeen (Polished Static Demo)

This is a static, client-side demo of the CyberSecuriTeen training app. It is ready to deploy to GitHub Pages.

## Files
- index.html — Landing page
- signup.html / login.html — Account creation and login (stores user in browser localStorage)
- learning.html + lesson pages — Learning material hub and articles
- simulation/facebook.html — Facebook-style simulation (scrollable feed)
- simulation/gmail.html — Gmail-style simulation (scrollable inbox)
- dashboard.html — Parent / Teen dashboard (reads logs from localStorage)
- style.css, app.js — shared styling and logic
- README.md — This file

## How to deploy to GitHub Pages
1. Create a new GitHub repository.
2. Upload all files and folders from this project to the root of the repository.
3. In the repo on GitHub, go to **Settings → Pages** and select the branch `main` (or `master`) and `/ (root)` folder, then save.
4. Wait a minute and visit `https://<your-username>.github.io/<repo-name>/`

## How it works
- The demo stores accounts and logs in your browser `localStorage`. Actions like "Inspected suspicious post" and "Reported" are recorded and shown in the Dashboard.
- The simulations randomize content each time you open them so practice runs vary.

## Notes
- This is a demo for educational purposes. Do not use this to interact with real services.
- For contest/demo use, open `index.html` and create a test account first.
