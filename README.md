# 🧠 Code Debugging Trainer

An interactive **HTML/CSS/JavaScript web app** that helps users practice fixing buggy JavaScript code snippets.  
Each challenge presents a **broken code block**, and players must **edit, run, and debug** it correctly to earn points and level up.  

🔥 Designed for aspiring web developers who want to sharpen their debugging and problem-solving skills — all in a fun, gamified environment.

---

## 🚀 Features

- 💥 **Buggy Code Challenges** — Fix real JavaScript errors and logic bugs.
- 🧩 **Live Code Editor** — Type, edit, and run code instantly in the browser.
- 🧠 **Scoring System** — Earn points for every successful fix.
- 🧱 **Level-Based Challenges** — From basic syntax errors to advanced logic bugs.
- 💾 **Local Progress Save** — Your progress is saved automatically using `localStorage`.
- 🎨 **Aesthetic UI** — Clean dark theme, glowing accents, and smooth animations.
- 📄 **No Login Needed** — 100% front-end; no backend or Firebase required.

---

## 🧰 Tech Stack

| Technology | Purpose |
|-------------|----------|
| **HTML5** | Structure and layout |
| **CSS** | Styling and animations |
| **JavaScript (Vanilla)** | Logic, challenge system, and evaluation |
| **localStorage** | Save progress locally |


---

## 🕹️ How It Works

1. The app shows a short **JavaScript snippet with one or more bugs**.  
2. The player **fixes the code** inside the editor.  
3. Pressing **Run Code** executes the script safely in a sandbox.  
4. If the code runs correctly (or matches the expected output),  
   ✅ a success message appears and points are awarded.  
5. Progress automatically saves as you move through challenges.

---

## 🧩 Example Challenge

```js
// Expected output: "Hello World"
function sayHello() {
  console.log("Hello" + word);
}
sayHello();
