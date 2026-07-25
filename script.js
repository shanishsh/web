const btn = document.getElementById("startBtn");
const man = document.getElementById("man");
const video = document.getElementById("bgVideo");
const overlay = document.getElementById("overlay");

let position = -100;
let started = false;
let videoStarted = false;

btn.addEventListener("click", () => {

    if (started) return;
    started = true;

    btn.disabled = true;
    btn.innerText = "Walking...";

    // Ensure video starts from the beginning
    video.currentTime = 0;

    // Mobile/Desktop responsive values
    const endPosition = window.innerWidth + 100;
    const halfPosition = window.innerWidth / 2;

    const walk = setInterval(() => {

        position += 5;
        man.style.left = position + "px";

        // Show and play video when man reaches halfway
        if (position >= halfPosition && !videoStarted) {

            videoStarted = true;

            video.style.display = "block";
            overlay.style.display = "block";

            video.muted = false;

            video.play().catch(err => {
                console.log("Video couldn't autoplay:", err);
            });
        }

        // Stop when the man exits the screen
        if (position >= endPosition) {

            clearInterval(walk);

            btn.innerText = "Finished";

        }

    }, 30);

});

// If the window is resized, keep the man within bounds
window.addEventListener("resize", () => {
    if (position > window.innerWidth) {
        man.style.left = (window.innerWidth + 100) + "px";
    }
});