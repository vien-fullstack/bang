const toggle = document.getElementById("theme-toggle");
toggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  toggle.textContent = document.body.classList.contains("light-mode") ? "🌞" : "🌙";
});


document.querySelectorAll(".navbar a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    const offsetTop = target.offsetTop - 70;
    window.scrollTo({ top: offsetTop, behavior: "smooth" });
  });
});

const fadeEls = document.querySelectorAll(".fade-in");
function reveal() {
  fadeEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) el.classList.add("show");
  });
}
window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);

  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImg");
  const closeBtn = document.getElementsByClassName("close")[0];

  document.querySelectorAll(".clickable-img").forEach(img => {
    img.addEventListener("click", () => {
      modal.style.display = "block";
      modalImg.src = img.src;
    });
  });

  closeBtn.onclick = () => {
    modal.style.display = "none";
  };

  window.onclick = (e) => {
    if (e.target === modal) modal.style.display = "none";
  };
document.addEventListener("DOMContentLoaded", () => {
  const popup = document.getElementById("image-popup");
  const popupImg = document.getElementById("popup-img");
  const closeBtn = popup.querySelector(".close");

  if (!popup || !popupImg || !closeBtn) {
    console.warn("Popup elements not found — check IDs/classes.");
    return;
  }

  document.body.addEventListener("click", (e) => {
    const img = e.target.closest && e.target.closest(".activity-img");
    if (!img) return;
    popupImg.src = img.src;
    popup.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; 
  });

  function closePopup() {
    popup.setAttribute("aria-hidden", "true");
    popupImg.src = "";
    document.body.style.overflow = ""; 
  }

  closeBtn.addEventListener("click", closePopup);
  popup.addEventListener("click", (e) => {
    if (e.target === popup) closePopup();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && popup.getAttribute("aria-hidden") === "false") {
      closePopup();
    }
  });
});
const faders = document.querySelectorAll(".fade-in");
const appearOnScroll = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("show");
    });
  },
  { threshold: 0.2 }
);
faders.forEach(fade => appearOnScroll.observe(fade));
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  alert("Thank you for your message! I'll get back to you soon.");

  contactForm.reset();
});

const themeBtn = document.getElementById("theme-toggle");
let themeState = 0; 

themeBtn.addEventListener("click", () => {
  document.body.classList.remove("light-mode", "pixel-mode");

  if (themeState === 0) {
    document.body.classList.add("light-mode");
    themeBtn.textContent = "☀️";
    themeState = 1;
  } else if (themeState === 1) {
    document.body.classList.add("pixel-mode");
    themeBtn.textContent = "🎮";
    themeState = 2;
  } else {
    themeBtn.textContent = "🌙";
    themeState = 0;
  }
});
const mascot = document.querySelector(".floating-mascot");
const mascotBody = document.querySelector(".mascot-body");
const bubble = document.getElementById("mascot-bubble");
const devName = document.getElementById("devName");

function randomFloat() {
  const margin = 100;
  const x = Math.random() * (window.innerWidth - 100 - margin);
  const y = Math.random() * (window.innerHeight - 100 - margin);
  mascot.style.transform = `translate(${x}px, ${y}px)`;
}
setInterval(randomFloat, 6000);
function showBubble(text) {
  bubble.textContent = text;
  const rect = mascot.getBoundingClientRect();

  let x = rect.left + rect.width / 2;
  let y = rect.top - 40;

  x = Math.max(10, Math.min(x, window.innerWidth - 150));
  y = Math.max(10, Math.min(y, window.innerHeight - 40));

  bubble.style.left = `${x}px`;
  bubble.style.top = `${y}px`;

  bubble.classList.add("show");
  setTimeout(() => bubble.classList.remove("show"), 2500);
}


function setEmotion(emotion, duration = 2000) {
  mascotBody.classList.remove("happy", "sad", "angry");
  mascotBody.classList.add(emotion);
  setTimeout(() => mascotBody.classList.remove(emotion), duration);
}

const greetings = ["Hello!", "Hi there!", "Nice to see you!", "How are you?", "Beep boop!"];
setInterval(() => {
  const random = greetings[Math.floor(Math.random() * greetings.length)];
  setEmotion("happy", 2000);
  showBubble(random);
}, 10000);



if (devName) {
  devName.addEventListener("click", (event) => {
    event.stopPropagation(); 
    setEmotion("angry", 2500);
    showBubble("Don't touch my developer!");
  });

  devName.addEventListener("touchstart", (event) => {
    event.stopPropagation();
    setEmotion("angry", 2500);
    showBubble("Don't touch my developer!");
  
});
const mascotMessages = [
  "Hello there!",
  "Hi friend!",
  "Nice to see you!",
  "Beep boop!",
  "How’s your day going?",
  "You look great today!",
  "Ready to code?",
  "Stay awesome!",
  "Hey hey!",
  "I’m your floating buddy!",
  "Need some help?"
];

mascotBody.addEventListener("click", () => {
  setEmotion("happy", 2000);
  const randomMsg = mascotMessages[Math.floor(Math.random() * mascotMessages.length)];
  showBubble(randomMsg);
});
mascotBody.addEventListener("touchstart", () => {
  setEmotion("happy", 2000);
  const randomMsg = mascotMessages[Math.floor(Math.random() * mascotMessages.length)];
  showBubble(randomMsg);

});
function devReact() {
  console.log("Developer name tapped!"); 
  setEmotion("angry", 2500);
  showBubble("Don't touch my developer!");
}

devName.addEventListener("click", devReact);
devName.addEventListener("touchstart", devReact);
const mascotHome = document.getElementById("mascot-home");

let homeX = 40;
let homeY = window.innerHeight - 120; 

function returnToHome() {
  mascot.style.transition = "transform 1.5s ease-in-out";
  mascot.style.transform = `translate(${homeX}px, ${homeY - 80}px)`;

  setEmotion("happy", 3000);
  showBubble("Charging... ⚡");

  setTimeout(() => {
    showBubble("Fully charged!");
  }, 2000);
}

mascotHome.addEventListener("click", returnToHome);
mascotHome.addEventListener("touchstart", returnToHome);
const sections = document.querySelectorAll("section");
let currentSection = "";

function checkSection() {
  let foundSection = "";
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
      foundSection = section.id;
    }
  });

  if (foundSection && foundSection !== currentSection) {
    currentSection = foundSection;
    let message = "";

    switch (currentSection) {
      case "home":
        message = "We’re back home! 🏠";
        break;
      case "resume":
        message = "We’re in my Resume section! 📜";
        break;
      case "education":
        message = "Here’s my Education section! 🎓";
        break;
      case "experience":
        message = "We’re now in Experience! 💼";
        break;
      case "projects":
        message = "Check out my Projects! 🚀";
        break;
      case "activities":
        message = "Here are my Activities! 🎯";
        break;
      case "contact":
        message = "We’re at the Contact section! 📬";
        break;
      default:
        message = `We’re now in ${currentSection}!`;
    }

    setEmotion("happy", 2000);
    showBubble(message);
  }
}

window.addEventListener("scroll", checkSection);
try {
  window.SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!window.SpeechRecognition) {
    console.warn("Speech recognition not supported in this browser.");
  } else {
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    const synth = window.speechSynthesis;
    let isListening = false;

    const themeBtn = document.getElementById("theme-toggle");
    let themeState = 0; 

    function switchTheme() {
      document.body.classList.remove("light-mode", "pixel-mode");

      if (themeState === 0) {
        document.body.classList.add("light-mode");
        themeBtn.textContent = "☀️";
        themeState = 1;
        speak("Theme changed to light mode.");
      } else if (themeState === 1) {
        document.body.classList.add("pixel-mode");
        themeBtn.textContent = "🎮";
        themeState = 2;
        speak("Theme changed to pixel mode.");
      } else {
        themeBtn.textContent = "🌙";
        themeState = 0;
        speak("Theme changed to dark mode.");
      }
      setEmotion("happy", 2000);
    }

    function speak(text) {
      if (synth.speaking) synth.cancel(); 
      const utter = new SpeechSynthesisUtterance(text);
      utter.pitch = 1;
      utter.rate = 1;
      utter.volume = 1;

      const voices = synth.getVoices();
      utter.voice =
        voices.find(v => v.lang.includes("en-PH") || v.name.toLowerCase().includes("filipino")) ||
        voices.find(v => v.lang.includes("en")) ||
        null;

      synth.speak(utter);
      showBubble(text);
      console.log("🎙️ Speaking:", text);
    }

    recognition.onstart = () => {
      isListening = true;
      console.log("🎤 Calvien is now listening...");
    };

    recognition.onresult = (event) => {
      const transcript = event.results[event.results.length - 1][0].transcript.trim().toLowerCase();
      console.log("🧠 Heard:", transcript);

      if (transcript.includes("hey calvien")) {
        speak("Hello! How can I help you?");
        setEmotion("happy", 2000);
        return;
      }

      if (
        transcript.includes("am i handsome") ||
        transcript.includes("am i good looking") ||
        transcript.includes("do i look good")
      ) {
        speak("Yes po, opo!");
        setEmotion("happy", 2000);
        return;
      }

      if (transcript.includes("you're ugly") || transcript.includes("you are ugly")) {
        speak("No you! Just kidding 😄");
        setEmotion("happy", 2000);
        return;
      }
       if (transcript.includes("is cortez handsome?") || transcript.includes("s cortez handsome?")) {
        speak("Yess very much");
        setEmotion("happy", 2000);
        return;
       }

      if (transcript.includes("port")) {
        speak("Pip pip!");
        setEmotion("happy", 2000);
        return;
      }

      if (transcript.includes("change theme")) {
        switchTheme();
        return;
      }

      const sections = {
        home: "home",
        resume: "resume",
        education: "education",
        experience: "experience",
        projects: "projects",
        activities: "activities",
        contact: "contact"
      };

      for (const [key, id] of Object.entries(sections)) {
        if (
          transcript.includes(`go to ${key}`) ||
          transcript.includes(`open ${key}`) ||
          transcript === key
        ) {
          const section = document.getElementById(id);
          if (section) {
            speak(`Going to ${key}, we’re here!`);
            setEmotion("happy", 2500);
            section.scrollIntoView({ behavior: "smooth" });
          } else {
            speak(`Sorry, I can't find the ${key} section.`);
          }
          return;
        }
      }

      if (transcript.includes("stop listening")) {
        speak("Okay, I’ll stop listening for now.");
        isListening = false;
        recognition.stop();
        return;
      }
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      if (event.error === "not-allowed") {
        alert("Microphone access denied. Please allow mic permissions.");
      }
    };

    recognition.onend = () => {
      console.log("Recognition ended.");
      if (isListening) {
        console.log("Restarting Calvien listener...");
        setTimeout(() => recognition.start(), 1200);
      }
    };

    window.addEventListener("load", () => {
      try {
        recognition.start();
        console.log("🎧 Calvien started listening automatically.");
      } catch (err) {
        console.warn("Autostart blocked until user interaction (browser policy).");
      }
    });
  }
} catch (err) {
  console.error("Voice assistant failed to initialize:", err);
}
}
const menuToggle = document.getElementById("menu-toggle");
const navbarNav = document.querySelector("header.navbar nav");

menuToggle.addEventListener("click", () => {
  navbarNav.classList.toggle("active");
  menuToggle.textContent = navbarNav.classList.contains("active") ? "✖" : "☰";
});

const loader = document.getElementById("page-loader");
const bar = document.getElementById("loaderBar");
const text = document.getElementById("loaderText");
const mascot2 = document.getElementById("loaderMascot");

let progress = 0;
const duration = 11000; 
const steps = 500;      
const stepTime = duration / steps;

const interval = setInterval(() => {
  if (progress < 500) {
    progress++;
    const percent = (progress / 5).toFixed(0); 
    bar.style.width = percent + "%";
    text.textContent = percent + "%";
    
    const moveX = (progress / 500) * 500 - 25; 
    mascot.style.transform = `translateX(${moveX}px)`;
  } else {
    clearInterval(interval);
    setTimeout(() => {
      loader.classList.add("hidden");
      document.body.classList.remove("loading");
    }, 1000);
  }
}, stepTime);
document.getElementById("photo-toggle").addEventListener("click", () => {
    window.location.href = "photobooth.html"; // opens new photo booth page
});
document.getElementById("games-btn").addEventListener("click", () => {
  window.location.href = "it-lab.html";
});

document.body.classList.add("loading");

document.getElementById("games-btn").addEventListener("click", function() {
    window.location.href = "it-lab.html";
});

document.addEventListener("DOMContentLoaded", () => {
  const music = document.getElementById("bgMusic");
  const btn = document.getElementById("musicBtn");
  let isPlaying = false;

  // Function to play music
  const playMusic = () => {
    music.volume = 0.6;
    music.play().then(() => {
      isPlaying = true;
      btn.textContent = "⏸"; // change icon to pause
      btn.title = "Pause Music";
    }).catch(err => {
      console.warn("Autoplay blocked. User must click Play:", err);
    });
  };

  // Function to pause music
  const pauseMusic = () => {
    music.pause();
    isPlaying = false;
    btn.textContent = "🎵"; // back to play icon
    btn.title = "Play Music";
  };

  // Button click toggles play/pause
  btn.addEventListener("click", () => {
    if (isPlaying) pauseMusic();
    else playMusic();
  });

  // Try to autoplay muted, then unmute when playing
  music.muted = true;
  music.play().then(() => {
    setTimeout(() => {
      music.muted = false;
      music.volume = 0.6;
      isPlaying = true;
      btn.textContent = "⏸";
      btn.title = "Pause Music";
    }, 500);
  }).catch(() => {
    // If blocked, stay paused and wait for user to click
    console.warn("Autoplay with sound blocked — waiting for user click.");
  });
});


