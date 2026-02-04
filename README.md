Skhumbuzo Techs - Demo Event Site
================================

What this is
-------------
A single-page, clean, modern tech-style website demo created for the assessment task "Skhumbuzo Techs".
It includes a demo chat widget (client-side) and a placeholder demo payment flow (client-side).
Payment gateway integration is demonstrated as a placeholder; production use requires server-side integration.

Files
-----
- index.html
- styles.css
- script.js
- README.md

How to test locally
-------------------
1. Unzip the package.
2. Open index.html in your browser (double-click or serve via a static server).
3. Use the chat button (bottom-right) to open the demo chat.
4. Fill the registration form and click "Pay (Demo)" to see the local demo behaviour.

PayFast / PayU integration notes
-------------------------------
This project includes a demo placeholder for PayFast. For real payments:
- Follow PayFast (or PayU) docs to create merchant account & sandbox.
- Implement server-side endpoints to create a secure signature and verify notifications.
- Never expose merchant passphrases or validation logic in client-side code.

Deploying
---------
You can deploy this static site on:
- GitHub Pages
- Netlify
- Vercel
Or upload to your hosting control panel (cPanel).

What to submit
----------------
- index.html (complete page)
- styles.css
- script.js
- README.md

Contact
-------
Built by Skhumbuzo Miya
