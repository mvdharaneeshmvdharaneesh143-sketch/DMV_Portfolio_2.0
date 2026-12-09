
const intro = document.getElementById("intro");
const skipButton = document.getElementById("skipIntro");

function closeIntro() {
  intro.classList.add("hide");
  sessionStorage.setItem("dmvIntroSeen", "true");
}

if (sessionStorage.getItem("dmvIntroSeen") === "true") {
  intro.classList.add("hide");
} else {
  setTimeout(closeIntro, 5000);
}

skipButton.addEventListener("click", closeIntro);

