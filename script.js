document.addEventListener("DOMContentLoaded", () => {

  const enterBtn = document.getElementById("enterBtn");
  const dateInput = document.getElementById("dateInput");
  const unlock = document.getElementById("unlock-screen");
  const main = document.getElementById("main");
  const timer = document.getElementById("timer");
  const giftBox = document.getElementById("gift-box");

  const correctDates = ["15/07/2023", "15-07-2023", "2023-07-15", "15/07/23"];

  // ===== DESBLOQUEIO =====
  enterBtn.addEventListener("click", () => {
    const v = dateInput.value.trim();
    if (correctDates.includes(v)) {
      unlock.classList.add("hidden");
      main.classList.remove("hidden");
      initGame();
    } else {
      alert("Acesso negado, você não é meu momo🤨");
      dateInput.focus();
    }
  });

  // ======== MINI-GAME ============
  function initGame() {
    const cv = document.getElementById("game");
    const ctx = cv.getContext("2d");

    let player = { x: 160, y: 380, r: 18 };
    let objs = [];
    let score = 0;
    let running = true;

    // Spawns
    function spawn() {
      objs.push({
        x: Math.random() * 300 + 10,
        y: -10,
        r: 10,
        good: Math.random() < 0.7
      });
    }
    setInterval(spawn, 650);

    // Movimento
    cv.addEventListener("mousemove", e => {
      const rect = cv.getBoundingClientRect();
      player.x = e.clientX - rect.left;
    });

    // Corações
    function drawHeart(x, y, color) {
      ctx.beginPath();
      ctx.arc(x, y, 7, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    }

    // Loop
    function loop() {
      if (!running) return;

      ctx.clearRect(0, 0, 320, 420);

      // Fundo
      const g = ctx.createLinearGradient(0, 0, 0, 420);
      g.addColorStop(0, "#ffffff");
      g.addColorStop(1, "#ffe6ff");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 320, 420);

      // Jogador
      ctx.fillStyle = "#7a3db8";
      ctx.beginPath();
      ctx.arc(player.x, player.y, player.r, 0, Math.PI * 2);
      ctx.fill();

      // Objetos
for (let i = objs.length - 1; i >= 0; i--) {
  let o = objs[i];
  o.y += 1.8;

  // === DESENHAR EMOJIS ===
  ctx.font = `${o.r * 2}px serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  if (o.good) {
      ctx.fillText("💜", o.x, o.y);
  } else {
      ctx.fillText("❌", o.x, o.y);
  }


        // Colisão
        let dx = player.x - o.x;
        let dy = player.y - o.y;
        let dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < player.r + o.r) {
          objs.splice(i, 1);
          score += o.good ? 1 : -1;
          if (score < 0) score = 0;

          timer.textContent = "Pontos: " + score;

          // Vitória
          if (score >= 10) {
            winMiniGame();
            return;
          }
        }

        if (o.y > 460) objs.splice(i, 1);
      }

      requestAnimationFrame(loop);
    }

    loop();
  }

  // ========= VITÓRIA ==========
  function winMiniGame() {
    const mini = document.getElementById("minigame-container");
    mini.style.display = "none";

    giftBox.style.display = "block";
  }

  // Clicar no presente
  giftBox.addEventListener("click", () => {
    window.location.href = "historia.html";
  });

});
