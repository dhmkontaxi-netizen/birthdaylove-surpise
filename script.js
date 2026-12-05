
const terminalLines = [
    "> my love",
    "...",
    "> today's your birthday",
    "...",
    "> so I made this computer program for you",
    "...",
    "(◍•ᴗ•◍) ⸜(｡˃ ᵕ ˂ )⸝♡ (˶>⩊<˶)"
  ];
  
  const terminal = document.getElementById("terminal-text");
  const enterButton = document.getElementById("enter-button");
  const terminalScreen = document.getElementById("terminal-screen");
  const birthdayScene = document.getElementById("birthday-scene");
  
  let lineIndex = 0;
  let characterIndex = 0;
  
  function typeNextCharacter() {
    if (!terminal) return;
  
    if (lineIndex >= terminalLines.length) {
      enterButton?.classList.remove("hidden");
      return;
    }
  
    const line = terminalLines[lineIndex];
  
    if (characterIndex < line.length) {
      terminal.textContent += line[characterIndex];
      characterIndex++;
      setTimeout(typeNextCharacter, 65);
    } else {
      terminal.textContent += "\n";
      lineIndex++;
      characterIndex = 0;
      setTimeout(typeNextCharacter, 450);
    }
  }
  
  typeNextCharacter();
  
  // Enter the birthday scene
  enterButton?.addEventListener("click", () => {
    terminalScreen?.classList.add("hidden");
    birthdayScene?.classList.remove("hidden");
  });
  
  // Blow out the candles
  const blowButton = document.getElementById("blow-button");
  const wishMessage = document.getElementById("wish-message");
  
  blowButton?.addEventListener("click", () => {
    document.querySelectorAll(".flame").forEach(flame => {
      flame.style.opacity = "0";
    });
  
    blowButton.textContent = "♡ Wish made!";
  
    if (wishMessage) {
      wishMessage.textContent = "May your wish come true. ✨";
    }
  });
  
  // Open and close the permanent birthday note
  const openCard = document.getElementById("open-card");
  const letterModal = document.getElementById("letter-modal");
  const closeCard = document.getElementById("close-card");
  
  openCard?.addEventListener("click", () => {
    letterModal?.classList.remove("hidden");
  });
  
  closeCard?.addEventListener("click", () => {
    letterModal?.classList.add("hidden");
  });
  
  // Close the note by clicking outside the paper
  letterModal?.addEventListener("click", event => {
    if (event.target === letterModal) {
      letterModal.classList.add("hidden");
    }
  });
  
  // Close the note with the Escape key
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      letterModal?.classList.add("hidden");
    }
  });
  