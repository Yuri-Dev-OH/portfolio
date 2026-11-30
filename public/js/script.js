/**
 * @fileoverview Interações do portfólio: navbar e cards de habilidades.
 * O conteúdo é estático e fica em index.html.
 */

/** Alterna a navbar entre barra transparente e pílula conforme a rolagem. */
function iniciarNavbar() {
    const nav = document.querySelector('.custom-nav');
    const atualizar = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
    window.addEventListener('scroll', atualizar, {passive: true});
    atualizar();  // Cobre recarga no meio da página.
}

/** Mostra a descrição do card clicado, mantendo apenas um aberto. */
function iniciarCards() {
    const cards = document.querySelectorAll('.card-tech');
    cards.forEach((card) => {
        card.addEventListener('click', () => {
            const abrir = !card.classList.contains('active');
            cards.forEach((outro) => {
                const ativo = abrir && outro === card;
                outro.classList.toggle('active', ativo);
                outro.setAttribute('aria-pressed', String(ativo));
            });
        });
    });
}

iniciarNavbar();
iniciarCards();
