const snow = document.getElementById("snow");

// List of emojis to fall randomly
const emojis = ["❄", "❅", "❆", "👻", "🎂", "🌸", "🥚", "✨", "💣", "🎁","♿","⚔️"];

function createSnowflake() {
    const flake = document.createElement("div");
    flake.classList.add("snowflake");

    // Pick random emoji
    flake.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    // Random horizontal position
    flake.style.left = Math.random() * window.innerWidth + "px";

    // Random size
    const size = 10 + Math.random() * 25;
    flake.style.fontSize = size + "px";

    // Random falling duration (smooth)
    const duration = 5 + Math.random() * 7;
    flake.style.animationDuration = `${duration}s`;

    // Remove when done
    flake.addEventListener("animationend", () => flake.remove());

    snow.appendChild(flake);
}

// Create a flake every 150 ms
setInterval(createSnowflake, 150);
