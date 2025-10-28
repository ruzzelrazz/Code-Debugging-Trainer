document.addEventListener('DOMContentLoaded', () => {
    // --- DOM ELEMENTS ---
    const levelEl = document.getElementById('level');
    const scoreEl = document.getElementById('score');
    const challengeTitleEl = document.getElementById('challenge-title');
    const challengeDescriptionEl = document.getElementById('challenge-description');
    const codeEditor = document.getElementById('code-editor');
    const runBtn = document.getElementById('run-btn');
    const resetBtn = document.getElementById('reset-btn');
    const outputEl = document.getElementById('output');

    // --- CHALLENGES DATA ---
    const challenges = [
        {
            id: 1,
            title: 'Challenge #1: Say Hello',
            description: 'The code is supposed to log "Hello World" to the console, but a variable is missing. Define the `word` variable to fix it.',
            buggyCode: `function sayHello() {\n  console.log("Hello " + word);\n}\nsayHello();`,
            test: (userCode, log) => {
                let capturedOutput = '';
                const originalLog = console.log;
                console.log = (...args) => { capturedOutput += args.join(' '); };
                
                try {
                    eval(userCode);
                } finally {
                    console.log = originalLog;
                }

                log(capturedOutput); // Log to the UI

                if (capturedOutput.trim() !== 'Hello World') {
                    return 'The output was not "Hello World".';
                }
                return true;
            }
        },
        {
            id: 2,
            title: 'Challenge #2: Sum of Numbers',
            description: 'This function should return the sum of two numbers, but it has a logic error.',
            buggyCode: `function sum(a, b) {\n  return a - b;\n}`,
            test: (userCode) => {
                let result;
                eval(userCode + '; result = sum(10, 5);');
                if (result !== 15) {
                    return `Test failed: sum(10, 5) returned ${result}, but expected 15.`;
                }
                eval(userCode + '; result = sum(-1, 1);');
                if (result !== 0) {
                    return `Test failed: sum(-1, 1) returned ${result}, but expected 0.`;
                }
                return true;
            }
        },
        {
            id: 3,
            title: 'Challenge #3: Find the Max Number',
            description: 'This function should find the maximum number in an array, but it fails with arrays of negative numbers.',
            buggyCode: `function findMax(arr) {\n  let max = 0; // Hint: What should the initial value be?\n  for (let i = 0; i < arr.length; i++) {\n    if (arr[i] > max) {\n      max = arr[i];\n    }\n  }\n  return max;\n}`,
            test: (userCode) => {
                let result;
                eval(userCode + '; result = findMax([-1, -5, -10]);');
                if (result !== -1) {
                    return `Test failed: findMax([-1, -5, -10]) returned ${result}, but expected -1.`;
                }
                eval(userCode + '; result = findMax([1, 100, 50]);');
                if (result !== 100) {
                    return `Test failed: findMax([1, 100, 50]) returned ${result}, but expected 100.`;
                }
                return true;
            }
        },
        {
            id: 4,
            title: 'Challenge #4: Loop Error',
            description: 'This function should create the string "01234", but it has an off-by-one error in the loop.',
            buggyCode: `function createString() {\n  let s = '';\n  for (let i = 0; i < 4; i++) { // Hint: Check the loop condition\n    s += i;\n  }\n  return s;\n}`,
            test: (userCode) => {
                let result;
                eval(userCode + '; result = createString();');
                if (result !== '01234') {
                    return `Test failed: The function returned "${result}", but expected "01234".`;
                }
                return true;
            }
        },
        {
            id: 5,
            title: 'Challenge #5: Reverse a String',
            description: 'This function should reverse a string, but it\'s joining the characters incorrectly.',
            buggyCode: `function reverseString(str) {\n  return str.split('').reverse().join(' ');\n}`,
            test: (userCode) => {
                let result;
                eval(userCode + '; result = reverseString("hello");');
                if (result !== 'olleh') {
                    return `Test failed: reverseString("hello") returned "${result}", but expected "olleh".`;
                }
                return true;
            }
        }
    ];

    // --- STATE ---
    let currentLevel = 1;
    let score = 0;

    // --- CORE FUNCTIONS ---

    function loadChallenge(level) {
        const challenge = challenges.find(c => c.id === level);
        if (challenge) {
            challengeTitleEl.textContent = challenge.title;
            challengeDescriptionEl.innerHTML = challenge.description.replace(/`([^`]+)`/g, '<code>$1</code>');
            codeEditor.value = challenge.buggyCode;
            currentLevel = level;
            levelEl.textContent = currentLevel;
            outputEl.textContent = '';
            runBtn.disabled = false;
        } else {
            challengeTitleEl.textContent = "You've completed all challenges!";
            challengeDescriptionEl.textContent = "Congratulations! You are a debugging master.";
            codeEditor.value = "// You rock!\n\nconsole.log('All done!');";
            outputEl.textContent = `Final Score: ${score}`;
            runBtn.disabled = true;
        }
    }

    function runCode() {
        const userCode = codeEditor.value;
        outputEl.textContent = ''; 
        outputEl.style.color = 'var(--light-text)';

        const challenge = challenges.find(c => c.id === currentLevel);
        if (!challenge) return;

        try {
            let uiOutput = '';
            const logToUI = (...args) => {
                uiOutput += args.join(' ') + '\n';
            };

            const result = challenge.test(userCode, logToUI);

            outputEl.textContent = uiOutput || '(No direct output from code)';

            if (result === true) {
                Swal.fire({
                    title: 'Correct!',
                    text: 'You earned 10 points.',
                    icon: 'success',
                    confirmButtonText: 'Next Challenge'
                }).then(() => {
                    score += 10;
                    scoreEl.textContent = score;
                    saveProgress();
                    loadChallenge(currentLevel + 1);
                });
            } else {
                outputEl.style.color = 'var(--error-color)';
                const errorMessage = typeof result === 'string' ? result : 'Incorrect. Try again!';
                outputEl.textContent += `\n\n❌ ${errorMessage}`;
            }

        } catch (error) {
            outputEl.style.color = 'var(--error-color)';
            outputEl.textContent = `Runtime Error: ${error.message}`;
        }
    }
    
    function saveProgress() {
        localStorage.setItem('debuggingTrainer', JSON.stringify({ level: currentLevel, score }));
    }

    function loadProgress() {
        const savedData = JSON.parse(localStorage.getItem('debuggingTrainer'));
        if (savedData) {
            // Make sure the level from storage is not higher than the max level
            currentLevel = Math.min(savedData.level, challenges.length);
            score = savedData.score;
            levelEl.textContent = currentLevel;
            scoreEl.textContent = score;
        }
    }
    
    function resetProgress(){
        localStorage.removeItem('debuggingTrainer');
        currentLevel = 1;
        score = 0;
        levelEl.textContent = currentLevel;
        scoreEl.textContent = score;
        loadChallenge(currentLevel);
    }

    // --- EVENT LISTENERS ---
    runBtn.addEventListener('click', runCode);
    resetBtn.addEventListener('click', resetProgress);
    window.addEventListener('beforeunload', saveProgress);

    // --- INITIALIZATION ---
    loadProgress();
    loadChallenge(currentLevel);
});
