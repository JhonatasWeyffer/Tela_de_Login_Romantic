/* --- CORAÇÕES ANIMADOS --- */
const heartsContainer = document.querySelector('.hearts');

function random(min, max){ return Math.random()*(max-min)+min }

function createHeart(){
const heart = document.createElement('div');
heart.className = 'heart';
        
heart.innerHTML = '❤️';

// posições e tamanhos aleatórios
const size = Math.floor(random(22,72));
heart.style.fontSize = size + 'px';
heart.style.left = (Math.random()*100) + '%';

// variação da duração e atraso
const duration = random(6,16).toFixed(2);
const delay = random(0,2).toFixed(2);
heart.style.animation = `rise ${duration}s linear ${delay}s forwards`;

// rotação inicial aleatória
const rot = Math.floor(random(-45,45));
heart.style.transform = `rotate(${rot}deg)`;

heartsContainer.appendChild(heart);

// remover depois da animação terminar
setTimeout(()=> heart.remove(), (Number(duration)+Number(delay)+0.5)*1000);
}

// criar corações ao abrir
for(let i=0;i<10;i++){ setTimeout(createHeart, i*220) }
// criar corações continuamente 
const interval = setInterval(()=>{
  createHeart();
  if(document.hidden) return; 
}, 800);

/* --- CONTROLE DE ÁUDIO E IMAGEM --- */
const audio = document.querySelector("audio");
const img = document.querySelector("img");
const frase = document.querySelector("h1:nth-of-type(2)"); // pega o segundo <h1>

// tenta autoplay ao abrir a página
window.addEventListener("load", () => {
  audio.play().catch(() => {
    console.log("Autoplay bloqueado. Clique na imagem para iniciar.");
  });
});

// clique único → tocar áudio se não estiver tocando
img.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
  }
});

// duplo clique → pausar áudio
img.addEventListener("dblclick", () => {
  if (!audio.paused) {
    audio.pause();
  }
});
