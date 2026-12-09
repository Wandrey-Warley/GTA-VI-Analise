// ============================================================
// GTA VI — Análise | Scripts da página
// - Menu mobile
// - Galeria oficial (dados em js/galeria.js, gerado das imagens
//   baixadas) com filtros e lightbox com teclado.
// Comentários em português, como pede o projeto.
// ============================================================

// ---------- Menu mobile ----------
const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');
menuBtn.addEventListener('click', () => menu.classList.toggle('aberto'));
menu.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => menu.classList.remove('aberto'))
);

// ---------- Galeria ----------
const grade = document.getElementById('gradeGaleria');
const statusEl = document.getElementById('galeriaStatus');
const contTodos = document.getElementById('cont-todos');
let filtroAtual = 'todos';
let visiveis = []; // itens exibidos no filtro atual (para o lightbox navegar só neles)

const NOME_CATEGORIA = {
  personagens: 'Personagens',
  lugares: 'Lugares de Leonida',
  arte: 'Arte oficial',
};

function tituloItem(item) {
  return `${item.titulo} — ${item.grupo}`;
}

function renderizarGaleria() {
  visiveis = GALERIA.filter(i => filtroAtual === 'todos' || i.cat === filtroAtual);
  grade.innerHTML = '';
  visiveis.forEach((item, indice) => {
    const botao = document.createElement('button');
    botao.className = 'item-galeria';
    botao.type = 'button';
    botao.setAttribute('aria-label', `Ampliar: ${tituloItem(item)}`);
    const img = document.createElement('img');
    img.src = encodeURI(item.src);
    img.alt = tituloItem(item);
    img.loading = 'lazy'; // 191 imagens: só carrega o que aparece na tela
    const legenda = document.createElement('span');
    legenda.textContent = tituloItem(item);
    botao.append(img, legenda);
    botao.addEventListener('click', () => abrirLightbox(indice));
    grade.appendChild(botao);
  });
  statusEl.textContent = `Mostrando ${visiveis.length} de ${GALERIA.length} imagens oficiais. Todas da Rockstar Games.`;
}

contTodos.textContent = `(${GALERIA.length})`;

document.getElementById('filtros').addEventListener('click', (evento) => {
  const botao = evento.target.closest('.filtro');
  if (!botao) return;
  document.querySelectorAll('.filtro').forEach(b => b.classList.remove('ativo'));
  botao.classList.add('ativo');
  filtroAtual = botao.dataset.filtro;
  renderizarGaleria();
});

// ---------- Lightbox ----------
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxLegenda = document.getElementById('lightboxLegenda');
let indiceAtual = 0;

function mostrarLightbox() {
  const item = visiveis[indiceAtual];
  lightboxImg.src = encodeURI(item.src);
  lightboxImg.alt = tituloItem(item);
  lightboxLegenda.textContent = `${tituloItem(item)} · ${NOME_CATEGORIA[item.cat]} · ${indiceAtual + 1} de ${visiveis.length}`;
}

function abrirLightbox(indice) {
  indiceAtual = indice;
  mostrarLightbox();
  lightbox.classList.add('aberto');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden'; // trava a rolagem da página atrás
}

function fecharLightbox() {
  lightbox.classList.remove('aberto');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function navegar(passo) {
  indiceAtual = (indiceAtual + passo + visiveis.length) % visiveis.length;
  mostrarLightbox();
}

document.getElementById('lightboxFechar').addEventListener('click', fecharLightbox);
document.getElementById('lightboxAnterior').addEventListener('click', () => navegar(-1));
document.getElementById('lightboxProxima').addEventListener('click', () => navegar(1));
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) fecharLightbox(); });
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('aberto')) return;
  if (e.key === 'Escape') fecharLightbox();
  if (e.key === 'ArrowLeft') navegar(-1);
  if (e.key === 'ArrowRight') navegar(1);
});

// ---------- Início ----------
renderizarGaleria();
