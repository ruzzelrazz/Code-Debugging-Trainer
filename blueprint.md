# Code Debugging Trainer

## 🧠 Short Description:

The Code Debugging Trainer is an interactive web app where users practice fixing broken JavaScript code snippets. Each challenge presents a buggy piece of code, and users must edit and run it live in the built-in code editor. If they fix it correctly, they earn points and move to the next challenge — all stored locally.

## 🎯 Project Concept:

This web app helps users train their debugging ability by providing common JavaScript mistakes. The user types their fix directly in a live code editor, presses “Run,” and the app automatically checks if the code runs correctly or matches the expected output using a series of test cases.

## ⚙️ Core Features:

-   💥 **Buggy Code Challenges:** Each level displays a short code snippet with one or two bugs.
-   🧠 **Live Code Editor:** A `textarea` styled to look like a code editor.
-   🏆 **Scoring System:** Earn points for every correct fix, tracked with `localStorage`.
-   🧩 **Level System:** Progressive difficulty from syntax errors to logic bugs.
-   ✅ **Test-Driven Validation:** Instead of simple output matching, each challenge now has a `test` function that runs the user's code against multiple assertions, providing specific feedback on failure.
-   💅 **Success Popups:** Upon correctly solving a challenge, a stylish popup from the SweetAlert2 library appears, confirming the success before advancing to the next level.
-   **Footer Credit:** A footer is included to credit the creator of the application.

## 🎨 Aesthetic UI:

-   Modern dev-theme interface (dark mode, neon highlights).
-   Animated feedback: ✅ “Correct!” ✖️ “Try Again!”
-   Animated progress bar.
-   SweetAlert2 popups for a more engaging user experience.

## 💾 Local Progress:

-   Player’s score and level saved with `localStorage`.
-   “Reset Progress” button.

## 🧱 Tech Stack:

-   **HTML5:** Structure and challenge container.
-   **CSS3:** Aesthetic dark dev theme.
-   **JavaScript:** Logic for evaluating code, switching levels, and scoring.
-   **SweetAlert2:** For success popups.

## 🚀 Plan

### Stage 1: Initial Structure & UI (Completed)

1.  **Create `blueprint.md`:** Document the project.
2.  **Create `index.html`:** Set up the basic layout.
3.  **Create `style.css`:** Implement a dark, modern "dev-theme".
4.  **Create `main.js`:** Add initial logic for challenges and scoring.

### Stage 2: Improved Validation & More Challenges (Completed)

1.  **Refactor Validation Logic:** Switched from simple string comparison to a robust `test` function for each challenge. This allows for multiple assertions and provides specific feedback to the user on what failed.
2.  **Add New Challenges:** Expanded the challenge list from 2 to 5, covering a wider range of common errors.

### Stage 3: Success Popups (Completed)

1.  **Integrate SweetAlert2:** Added the SweetAlert2 library to `index.html`.
2.  **Implement Success Popup:** Updated `main.js` to display a success popup using SweetAlert2 when a challenge is solved correctly. The user now clicks "Next Challenge" in the popup to proceed.

### Stage 4: Footer (Completed)

1.  **Add Footer:** Added a footer to `index.html` with the name "Ruzzelrazz".
2.  **Style Footer:** Added basic styling to the footer in `style.css`.

### Stage 5: Massive Challenge Expansion (Next)

*   Add 45 new challenges, bringing the total to 50.
*   Organize challenges by category (Functions, Arrays, Objects, etc.).

### Stage 6: Future Enhancements

*   Integrate a real code editor like CodeMirror for syntax highlighting.
*   Add more UI feedback and animations (e.g., for incorrect answers).
