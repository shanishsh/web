const btn = document.getElementById("startBtn");
const man = document.getElementById("man");
const video = document.getElementById("bgVideo");
const overlay = document.getElementById("overlay");

let position = -100;

btn.onclick = () => {

    btn.disabled = true;

    const walk = setInterval(() => {

        position += 5;

        man.style.left = position + "px";

        // Halfway
        if(position >= window.innerWidth/2 && video.style.display===""){

            video.style.display="block";
            overlay.style.display="block";

            video.currentTime = 0;

            video.play();

        }

        // Stop at end
        if(position > window.innerWidth){

            clearInterval(walk);

        }

    },30);

}