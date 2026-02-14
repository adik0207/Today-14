const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const successMessage = document.getElementById("successMessage");
const container = document.querySelector(".container");

// YES button logic
yesBtn.addEventListener("click", () => {
    container.style.display = "none";
    successMessage.classList.remove("hidden");
});

// Function to move NO button safely inside screen
function moveButton() {
    const buttonWidth = noBtn.offsetWidth;
    const buttonHeight = noBtn.offsetHeight;

    const maxX = window.innerWidth - buttonWidth;
    const maxY = window.innerHeight - buttonHeight;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    noBtn.style.position = "absolute";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}

// Works on desktop (hover)
noBtn.addEventListener("mouseover", moveButton);

// Works on desktop + mobile (tap/click)
noBtn.addEventListener("click", moveButton);

// Extra mobile safety (touch devices)
noBtn.addEventListener("touchstart", moveButton);
