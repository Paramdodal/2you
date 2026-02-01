const title = document.getElementById("title");
const story = document.getElementById("story");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const heart = document.getElementById("heart");
const music = document.getElementById("music");

let step = 0;

const scenes = [
  "Some days feel ordinary…",
  "Some days feel lighter, without knowing why.",
  "And then there are moments that quietly matter."
];

yesBtn.addEventListener("click", () => {
  music.play();
  step++;

  if (step < scenes.length) {
    story.innerText = scenes[step];
  } else if (step === scenes.length) {
    title.innerText = "Will you be my Valentine?";
    story.innerText = "No pressure. Just something I wanted to ask.";
    yesBtn.innerText = "Yes 💕";
  } else {
    heart.innerText = "💖";
    title.innerText = "Perfect.";
    story.innerText = "Meet you on 14th February 💌";
    yesBtn.style.display = "none";
    noBtn.style.display = "none";
    launchConfetti();
  }
});

noBtn.addEventListener("mouseover", () => {
  noBtn.style.transform =
    `translate(${Math.random()*160-80}px, ${Math.random()*160-80}px)`;
});

function launchConfetti() {
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");
  canvas.width = innerWidth;
  canvas.height = innerHeight;

  const dots = Array.from({ length: 120 }, () => ({
    x: Math.random()*canvas.width,
    y: Math.random()*canvas.height,
    r: Math.random()*4+2,
    d: Math.random()*2+1
  }));

  function draw() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle = "#c7365f";
    dots.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fill();
      p.y += p.d;
      if(p.y>canvas.height) p.y=0;
    });
    requestAnimationFrame(draw);
  }
  draw();
}
