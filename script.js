const animateButton = document.getElementById("animateButton");
const musicNote = document.getElementById("musicNote");
const animationArea = document.getElementById("animationArea");

let animationRunning = false;

animateButton.addEventListener("click", function () {

    if (animationRunning) {
        return;
    }

    animationRunning = true;

    let horizontalPosition = 10;
    let direction = 1;
    let rotation = 0;

    const maximumPosition =
        animationArea.clientWidth - musicNote.offsetWidth - 10;

    const animation = setInterval(function () {

        horizontalPosition += 4 * direction;
        rotation += 8;

        musicNote.style.left = horizontalPosition + "px";
        musicNote.style.transform =
            "rotate(" + rotation + "deg)";

        if (horizontalPosition >= maximumPosition) {
            direction = -1;
        }

        if (horizontalPosition <= 10 && direction === -1) {
            clearInterval(animation);

            musicNote.style.left = "10px";
            musicNote.style.transform = "rotate(0deg)";

            animationRunning = false;
        }

    }, 20);
});