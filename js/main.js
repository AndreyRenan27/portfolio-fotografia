// ==========================================================================
// LÓGICA PRINCIPAL - PORTFÓLIO DE FOTOGRAFIA
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Projeto carregado com sucesso!');
    carregarFotografias();
    configurarModal();
    configurarParallax();
});

// 0. Configurar o efeito Parallax no fundo com otimização de performance
function configurarParallax() {
    const orb1 = document.querySelector('.orb-1');
    const orb2 = document.querySelector('.orb-2');
    const orb3 = document.querySelector('.orb-3');
    const bgImage = document.querySelector('.ambient-background-image');

    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.scrollY;
                
                // Movimentação otimizada
                if (orb1) orb1.style.transform = `translate3d(0, ${scrolled * 0.15}px, 0)`;
                if (orb2) orb2.style.transform = `translate3d(0, ${scrolled * -0.1}px, 0)`;
                if (orb3) orb3.style.transform = `translate3d(${scrolled * 0.02}px, ${scrolled * 0.08}px, 0)`;
                if (bgImage) bgImage.style.transform = `translate3d(0, ${scrolled * 0.05}px, 0)`;
                
                ticking = false;
            });
            ticking = true;
        }
    });
}

// 1. Função para buscar os dados de fotos (Simulando API do Instagram)
async function carregarFotografias() {
    try {
        const resposta = await fetch('./assets/data/posts.json');
        const fotos = await resposta.json();

        const container = document.getElementById('gallery-grid');
        container.innerHTML = '';

        fotos.forEach(foto => {
            const cardHTML = `
                <article class="photo-card" data-id="${foto.id}">
                    <div class="card-image-wrapper">
                        <img src="${foto.imagem}" alt="${foto.titulo}">
                    </div>
                    <div class="photo-info">
                        <h2 class="photo-title">${foto.titulo}</h2>
                        <p class="photo-caption">${foto.legenda}</p>
                        <span class="card-hint">Ler História &rarr;</span>
                    </div>
                </article>
            `;
            container.innerHTML += cardHTML;
        });

        // Após criar os cards, adicionamos o evento de clique em cada um
        adicionarEventosCards(fotos);

    } catch (erro) {
        console.error('Erro ao carregar as fotos:', erro);
        document.getElementById('gallery-grid').innerHTML = `
            <p class="loading-text">Erro ao carregar fotografias. Verifique o console.</p>
        `;
    }
}

// 2. Adicionar interatividade de clique para abrir o Storytelling
function adicionarEventosCards(fotos) {
    const container = document.getElementById('gallery-grid');
    // Usamos Event Delegation no container da galeria para garantir cliques perfeitos
    container.addEventListener('click', (e) => {
        const card = e.target.closest('.photo-card');
        if (!card) return;
        const fotoId = card.getAttribute('data-id');
        const fotoSelecionada = fotos.find(f => f.id === fotoId);

        if (fotoSelecionada) {
            abrirModal(fotoSelecionada);
        }
    });
}

// 3. Funcionalidades do Modal (Abrir, Fechar e Preencher Dados)
function configurarModal() {
    const modal = document.getElementById('story-modal');
    const btnClose = document.getElementById('modal-close');
    const overlay = document.getElementById('modal-overlay');
    const btnFullscreen = document.getElementById('fullscreen-btn');
    const lightbox = document.getElementById('lightbox-modal');
    const btnBack = document.getElementById('lightbox-back');

    // Fechar ao clicar no X
    btnClose.addEventListener('click', fecharModal);

    // Fechar ao clicar fora (no fundo escuro)
    overlay.addEventListener('click', fecharModal);

    // Fechar ao apertar a tecla ESC do teclado
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (lightbox.classList.contains('active')) {
                lightbox.classList.remove('active');
                // Volta para o modal (mantendo a foto)
                modal.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
            } else {
                fecharModal();
            }
        }
    });

    // Abrir Lightbox / Tela Cheia
    btnFullscreen.addEventListener('click', () => {
        const img = document.getElementById('modal-img');
        const lbImg = document.getElementById('lightbox-img');
        lbImg.src = img.src;
        lightbox.classList.add('active');
    });

    // Fechar Lightbox
    btnBack.addEventListener('click', () => {
        lightbox.classList.remove('active');
        // Volta para o modal (mantendo a foto)
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    });
}

function abrirModal(foto) {
    const modal = document.getElementById('story-modal');
    const dynamicBg = document.getElementById('modal-dynamic-bg');
    
    // Preenche os elementos do modal com os dados da foto
    document.getElementById('modal-img').src = foto.imagem;
    document.getElementById('modal-img').alt = foto.titulo;
    document.getElementById('modal-title').textContent = foto.titulo;
    document.getElementById('modal-story').textContent = foto.historia;
    document.getElementById('modal-location').textContent = foto.localizacao || 'Local desconhecido';
    document.getElementById('modal-camera').textContent = foto.camera || 'Não informada';
    document.getElementById('modal-date').textContent = foto.data || '';

    // Aplica a foto borrada no fundo dinâmico do modal
    if (dynamicBg) {
        dynamicBg.style.backgroundImage = `url('${foto.imagem}')`;
    }

    // Mostra o modal retirando a classe .hidden
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // Trava o scroll da página de fundo
}

function fecharModal() {
    const modal = document.getElementById('story-modal');
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto'; // Restaura o scroll da página
}
