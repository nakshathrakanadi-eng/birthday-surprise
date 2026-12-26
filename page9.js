const paragraphs = [
    "I know I couldn't get you an expensive birthday gift. I may not have a lot of money to buy you something fancy, but I wanted to give you something made with my own time, effort, and love. That's why I created this little website. Every little detail here carries a piece of my heart. Maybe it's not the most expensive gift, but I hope it makes you smile and reminds you how much you mean to me.",

    "Thank you for being my safe place, my happiness, my favourite headache, and my unexpected blessing. Thank you for existing and for being YOU.",

    "No matter what the future holds, I hope I get to keep making beautiful memories with you.",

    "Happy Birthday once again, my Baeboooo! ❤️"
];

const elements = document.querySelectorAll(".typing");
const finalMessage = document.querySelector(".final-message");

const lastText = "I LOVEEEE YOUHHHH SOOO MUCHHH! UMMAHH! 💋";

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function typeText(element, text) {
    for (const character of text) {
        element.textContent += character;
        await sleep(22);
    }
}

async function writeLetter() {

    for (let i = 0; i < paragraphs.length; i++) {
        await typeText(elements[i], paragraphs[i]);
        await sleep(500);
    }

    await sleep(500);
    await typeText(finalMessage, lastText);
}

writeLetter();