const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const response = document.getElementById("response");

yesBtn.addEventListener("click", function() {
    window.location.href = "page4.html";
});

noBtn.addEventListener("click", function() {
    window.location.href = "./page3.html";
});