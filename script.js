function abrirCarta() {
  document.querySelector('.tapa').style.transform = 'rotateX(180deg)';
  document.querySelector('.carta').style.display = 'block';
  document.getElementById('musica').play();
  crearPetalos();
}

function crearPetalos() {
  const canvas = document.getElementById('petalos');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  