const music = document.getElementById("backgroundMusic");

if (music) {
    const started = sessionStorage.getItem("musicStarted");
    const savedTime = Number(sessionStorage.getItem("musicTime") || 0);

    if (started === "true") {
        music.addEventListener("loadedmetadata", async () => {
            if (savedTime < music.duration) {
                music.currentTime = savedTime;
            }

            try {
                await music.play();
            } catch (error) {
                console.log("Tap the page to resume music.");
            }
        }, { once: true });
    }

    music.addEventListener("timeupdate", () => {
        sessionStorage.setItem("musicTime", music.currentTime);
    });

    window.addEventListener("pagehide", () => {
        sessionStorage.setItem("musicTime", music.currentTime);
    });
}

