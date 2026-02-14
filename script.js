const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const successMessage = document.getElementById("successMessage");
const container = document.querySelector(".container");

yesBtn.addEventListener("click", () => {
    container.style.display = "none";
    successMessage.classList.remove("hidden");
});

noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * window.innerWidth - 100;
    const y = Math.random() * window.innerHeight - 100;

    noBtn.style.position = "absolute";
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
});
