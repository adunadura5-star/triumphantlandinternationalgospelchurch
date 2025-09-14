let current = 0;
const verses = document.querySelectorAll(".verse");

function showNextVerse() {
  verses[current].classList.remove("active");
  current = (current + 1) % verses.length;
  verses[current].classList.add("active");
}

setInterval(showNextVerse, 4000); // change every 4 seconds
