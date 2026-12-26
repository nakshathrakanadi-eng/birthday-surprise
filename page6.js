const seal = document.getElementById("seal");
const envelope = document.getElementById("envelopeContainer");
const letter = document.getElementById("letter");
const openText = document.getElementById("openText");

let isOpened = false;

// Store the original letter and hide it immediately
const paragraphs = document.querySelectorAll(".letter-message p");

const letterTexts = [];

paragraphs.forEach((paragraph, index) => {
    letterTexts[index] = paragraph.textContent.trim();
    paragraph.textContent = "";
});

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Typing effect
async function typeLetter() {

    for (let i = 0; i < paragraphs.length; i++) {

        const text = letterTexts[i];

        for (const character of text) {
            paragraphs[i].textContent += character;
            await sleep(30);
        }

        // Small pause between paragraphs
        await sleep(300);
    }
}

seal.addEventListener("click", async function () {

    if (isOpened) return;

    isOpened = true;

    seal.style.opacity = "0";
    seal.style.transform = "translate(-50%, -50%) scale(0)";

    envelope.style.transform = "translateY(120px)";

    letter.style.zIndex = "5";
    letter.style.opacity = "1";
    letter.style.pointerEvents = "auto";
    letter.style.transform = "translate(-50%, -50%)";

    openText.textContent = "A LETTER JUST FOR YOU ❤️";

    await sleep(1200);

    typeLetter();
});