/* ================================
   BUTTON "NO" KABUR
================================ */
// const noBtn = document.getElementById("noBtn");

// if (noBtn) {
//   noBtn.addEventListener("mouseover", () => {
//     const parent = noBtn.parentElement;

//     // batas area gerak
//     const maxX = parent.clientWidth - noBtn.offsetWidth;
//     const maxY = parent.clientHeight - noBtn.offsetHeight;

//     const randomX = Math.random() * maxX;
//     const randomY = Math.random() * maxY;

//     noBtn.style.left = randomX + "px";
//     noBtn.style.top = randomY + "px";
//   });
// }

// /* ================================
//    NAVIGASI HALAMAN
// ================================ */
// function goNext() {
//   window.location.href = "date.html";
// }

// function saveDate() {
//   const date = document.getElementById("date").value;
//   const time = document.getElementById("time").value;
//   const activity = document.querySelector("input[name='activity']:checked");

//   if (!date || !time || !activity) {
//     alert("Lengkapi dulu ya ❤️");
//     return;
//   }

//   localStorage.setItem("date", date);
//   localStorage.setItem("time", time);
//   localStorage.setItem("activity", activity.value);

//   window.location.href = "result.html";
// }

// if (document.getElementById("rDate")) {
//   document.getElementById("rDate").innerText = localStorage.getItem("date");
//   document.getElementById("rTime").innerText = localStorage.getItem("time");
//   document.getElementById("rActivity").innerText =
//     localStorage.getItem("activity");
// }

// /* ================================
//    HEART CURSOR ANIMATION (DPI SAFE)
// ================================ */
// const canvas = document.getElementById("hearts");
// const ctx = canvas.getContext("2d");

// function resizeCanvas() {
//   const dpr = window.devicePixelRatio || 1;
//   canvas.width = window.innerWidth * dpr;
//   canvas.height = window.innerHeight * dpr;
//   canvas.style.width = window.innerWidth + "px";
//   canvas.style.height = window.innerHeight + "px";
//   ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
// }

// resizeCanvas();
// window.addEventListener("resize", resizeCanvas);

// let hearts = [];

// document.addEventListener("mousemove", (e) => {
//   hearts.push({
//     x: e.clientX,
//     y: e.clientY,
//     size: 12,
//     alpha: 1,
//   });
// });

// function drawHeart(x, y, size, alpha) {
//   ctx.fillStyle = `rgba(255, 0, 100, ${alpha})`;
//   ctx.beginPath();
//   ctx.moveTo(x, y);
//   ctx.bezierCurveTo(
//     x - size,
//     y - size,
//     x - size * 2,
//     y + size / 2,
//     x,
//     y + size * 2
//   );
//   ctx.bezierCurveTo(x + size * 2, y + size / 2, x + size, y - size, x, y);
//   ctx.fill();
// }

// function animate() {
//   ctx.clearRect(0, 0, canvas.width, canvas.height);

//   hearts.forEach((h, i) => {
//     drawHeart(h.x, h.y, h.size, h.alpha);
//     h.size -= 0.2;
//     h.alpha -= 0.02;

//     if (h.alpha <= 0) hearts.splice(i, 1);
//   });

//   requestAnimationFrame(animate);
// }

// animate();

// // CONFETTI HEART EFFECT ON RESULT PAGE
// if (document.querySelector(".card")) {
//   for (let i = 0; i < 30; i++) {
//     setTimeout(() => {
//       hearts.push({
//         x: Math.random() * window.innerWidth,
//         y: Math.random() * window.innerHeight,
//         size: 15,
//         alpha: 1,
//       });
//     }, i * 100);
//   }
// }
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("nextBtn").addEventListener("click", () => {
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const reason = document.querySelector('input[name="reason"]:checked');

    if (!date || !time || !reason) {
      alert("Please complete everything first 💕");
      return;
    }

    localStorage.setItem("date", date);
    localStorage.setItem("time", time);
    localStorage.setItem("reason", reason.value);

    window.location.href = "result.html";
  });
});
document.addEventListener("DOMContentLoaded", () => {
  /* =========================
     ❤️ HEART FOLLOW CURSOR
  ========================= */
  const canvas = document.createElement("canvas");
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  canvas.style.position = "fixed";
  canvas.style.top = 0;
  canvas.style.left = 0;
  canvas.style.pointerEvents = "none";
  canvas.style.zIndex = 9999;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  let hearts = [];

  document.addEventListener("mousemove", (e) => {
    hearts.push({
      x: e.clientX,
      y: e.clientY,
      size: 12,
      alpha: 1,
    });
  });

  function drawHeart(x, y, size, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size / 10, size / 10);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "hotpink";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-5, -5, -10, 5, 0, 10);
    ctx.bezierCurveTo(10, 5, 5, -5, 0, 0);
    ctx.fill();
    ctx.restore();
  }

  function animateHearts() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hearts.forEach((h, i) => {
      drawHeart(h.x, h.y, h.size, h.alpha);
      h.y -= 0.5;
      h.alpha -= 0.02;
      if (h.alpha <= 0) hearts.splice(i, 1);
    });
    requestAnimationFrame(animateHearts);
  }
  animateHearts();

  /* =========================
     👉 CONTINUE BUTTON
  ========================= */
  const nextBtn = document.getElementById("nextBtn");
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const date = document.getElementById("date").value;
      const time = document.getElementById("time").value;
      const reason = document.querySelector('input[name="reason"]:checked');

      if (!date || !time || !reason) {
        alert("Please complete everything first 💕");
        return;
      }

      localStorage.setItem("date", date);
      localStorage.setItem("time", time);
      localStorage.setItem("reason", reason.value);

      window.location.href = "result.html";
    });
  }
});
