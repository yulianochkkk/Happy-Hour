const texts = document.querySelectorAll(".typing-rotate p");
const typingSpeed = 100; // ms per character
const pauseTime = 1500;   // time to stay visible after typing
let index = 0;

function typeLine(line, callback) {
    line.style.display = "block";
    line.textContent = ""; // clear line
    const fullText = line.dataset.text || line.textContent;
    let i = 0;

    const interval = setInterval(() => {
        line.textContent += fullText[i];
        i++;
        if (i >= fullText.length) {
            clearInterval(interval);
            setTimeout(() => {
                line.style.display = "none"; // disappear
                callback();
            }, pauseTime);
        }
    }, typingSpeed);
}

// Start typing loop
function startTypingLoop() {
    const line = texts[index];
    const fullText = line.textContent;
    line.dataset.text = fullText; // store full text
    typeLine(line, () => {
        index = (index + 1) % texts.length;
        startTypingLoop();
    });
}

// Begin
startTypingLoop();
