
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
  
  // ENTER BUTTON — show the birthday scene
  if (enterButton) {
    enterButton.addEventListener("click", () => {
      terminalScreen?.classList.add("hidden");
      birthdayScene?.classList.remove("hidden");
    });
  }
  
  // Blow out the candles
  const blowButton = document.getElementById("blow-button");
  const wishMessage = document.getElementById("wish-message");
  
  if (blowButton) {
    blowButton.addEventListener("click", () => {
      document.querySelectorAll(".flame").forEach(flame => {
        flame.style.opacity = "0";
      });
  
      blowButton.textContent = "♡ Wish made!";
      if (wishMessage) {
        wishMessage.textContent = "May your wish come true. ✨";
      }
    });
  }
  
  // Personal birthday note
  const openCard = document.getElementById("open-card");
  const letterModal = document.getElementById("letter-modal");
  const closeCard = document.getElementById("close-card");
  const birthdayMessage = document.getElementById("birthday-message");
  const saveMessage = document.getElementById("save-message");
  const saveStatus = document.getElementById("save-status");
  
  // Restore saved note
  if (birthdayMessage) {
    birthdayMessage.value =
      localStorage.getItem("birthday-message") || "";
  }
  
  openCard?.addEventListener("click", () => {
    letterModal?.classList.remove("hidden");
  });
  
  closeCard?.addEventListener("click", () => {
    letterModal?.classList.add("hidden");
  });
  
  saveMessage?.addEventListener("click", () => {
    if (!birthdayMessage) return;
  
    localStorage.setItem("birthday-message", birthdayMessage.value);
  
    if (saveStatus) {
      saveStatus.textContent = "Your message has been saved ♡";
    }
  });
  
  // Photo frames — save and restore selected photos
  const photoIds = [
    "photo-one",
    "photo-two",
    "photo-three",
    "photo-four"
  ];
  
  photoIds.forEach((photoId, index) => {
    const input = document.getElementById(photoId);
    if (!input) return;
  
    const frame = input.closest(".photo-frame");
    if (!frame) return;
  
    const storageKey = `birthday-photo-${index + 1}`;
  
    function showPhoto(dataUrl) {
      frame.style.backgroundImage = `url("${dataUrl}")`;
      frame.classList.add("has-photo");
  
      const label = frame.querySelector("label");
      if (label) label.textContent = "";
    }
  
    // Restore photo when the website opens
    const savedPhoto = localStorage.getItem(storageKey);
    if (savedPhoto) showPhoto(savedPhoto);
  
    // Save a newly selected photo
    input.addEventListener("change", () => {
      const file = input.files?.[0];
      if (!file) return;
  
      if (!file.type.startsWith("image/")) {
        alert("Please choose an image.");
        return;
      }
  
      const reader = new FileReader();
  
      reader.onload = () => {
        const image = new Image();
  
        image.onload = () => {
          // Resize photos to help them fit browser storage
          const canvas = document.createElement("canvas");
          const maxSize = 1000;
          const scale = Math.min(
            1,
            maxSize / Math.max(image.width, image.height)
          );
  
          canvas.width = Math.round(image.width * scale);
          canvas.height = Math.round(image.height * scale);
  
          const context = canvas.getContext("2d");
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
  
          const smallerPhoto = canvas.toDataURL("image/jpeg", 0.78);
  
          try {
            localStorage.setItem(storageKey, smallerPhoto);
            showPhoto(smallerPhoto);
          } catch (error) {
            alert("Couldn't save this photo. Try a smaller picture.");
          }
        };
  
        image.src = reader.result;
      };
  
      reader.readAsDataURL(file);
    });
  });
  