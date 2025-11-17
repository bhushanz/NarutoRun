// ----------------------------
// ELEMENTS
// ----------------------------
const startBtn = document.getElementById("startBtn");
const runningTrack = document.getElementById("runningTrack");
const roadBreaks = document.querySelector(".roadBreakscontainer");
const naruto = document.querySelector(".naruto");
const obstacles = document.getElementById("obstacles");

let obstacleInterval;

// ----------------------------
// START BUTTON CLICK
// ----------------------------
startBtn.addEventListener("click", () => {
    startBtn.style.display = "none";          // hide button
    runningTrack.style.display = "block";     // show game track
    roadBreaks.style.display = "flex";        // show road
    startGame();                               // start obstacles
});

function spawnObstacle() {
    const fire = document.createElement("img");
    fire.src = "./GifFolder/Fire-unscreen.gif";
    fire.classList.add("fireObstacle");

    let position = window.innerWidth; // start right off screen
    fire.style.left = position + "px";

    obstacles.appendChild(fire);

    let interval = setInterval(() => {
        position -= 10;          // move speed
        fire.style.left = position + "px";

        checkCollision(fire);    
        if (position < -100) {   
            fire.remove();
            clearInterval(interval);
        }
    }, 20);
}


function startGame() {
    obstacleInterval = setInterval(() => {
        spawnObstacle();
    }, Math.random() * 1500 + 1000);
}

// ----------------------------
// NARUTO JUMP
// ----------------------------
function jump() {
    if (!naruto.classList.contains("jump")) {
        naruto.classList.add("jump");
        setTimeout(() => {
            naruto.classList.remove("jump");
        }, 500); // same as CSS animation duration
    }
}

document.addEventListener("keydown", (e) => {
    if (e.code === "Space" || e.code === "ArrowUp") {
        jump();
    }
});

function checkCollision(fire) {
    const narutoRect = naruto.getBoundingClientRect();
    const fireRect = fire.getBoundingClientRect();

    if (naruto.classList.contains("jump")) return;

    const isColliding =
        narutoRect.left < fireRect.right &&
        narutoRect.right > fireRect.left &&
        narutoRect.top < fireRect.bottom &&
        narutoRect.bottom > fireRect.top;
if (isColliding) {
    alert("Game Over!");
    clearInterval(obstacleInterval); // stop spawning
    document.querySelectorAll(".fireObstacle").forEach(f => f.remove()); // remove all fires

    // Reset game state
    startBtn.style.display = "block";       // show start button
    runningTrack.style.display = "none";    // hide running track
    roadBreaks.style.display = "none";      // hide road

    // Reset Naruto position (remove jump class if any)
    naruto.classList.remove("jump");
}
}
