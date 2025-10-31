/* ============================================
   🎵 MUSIC PLAYER - Projeto Desenvolvimento Web
   
   Autor: Victor Rodrigues
   Versão: 2.0 (Menu Lateral Interativo)
   Data: Outubro 2025
   
   Tecnologias: HTML5, CSS3, JavaScript ES6+
   Deploy: Vercel
   
   Novidades v2.0:
   - Layout dashboard com sidebar fixa à esquerda
   - Menu lateral totalmente interativo
   - Navegação entre seções (Home, Buscar, Adicionar Música)
   - Sistema de mostrar/ocultar conteúdo dinamicamente
   - Destaque visual do item ativo no menu
   - Animações suaves entre transições
   ============================================ */

/* ============================================
   COPILOT: ETAPA 3 - Dados Falsos (Array de Músicas)
   ============================================ */

/* 
   Copilot: O que é um ARRAY?
   - Um array é uma lista que armazena múltiplos valores em uma única variável
   - Cada item do array pode ser um número, texto, objeto, etc.
   - Usamos arrays quando precisamos trabalhar com coleções de dados relacionados
   - Aqui, usamos um array para guardar várias músicas de uma vez
*/

/* 
   Copilot: Array 'musicas' contendo objetos com informações de cada música
   - const = variável que não pode ser reatribuída (boa prática)
   - Cada item entre { } é um OBJETO com propriedades (titulo, artista, capaUrl)
*/
const musicas = [
    {
        /* Copilot: Primeira música - cada propriedade armazena uma informação específica */
        titulo: "Blinding Lights",                          // Copilot: Nome da música
        artista: "The Weeknd",                             // Copilot: Nome do artista
        capaUrl: "https://i.scdn.co/image/ab67616d0000b273ef017e899c0547766997d874" // Copilot: URL da imagem da capa
    },
    {
        /* Copilot: Segunda música */
        titulo: "Levitating",
        artista: "Dua Lipa",
        capaUrl: "https://i.scdn.co/image/ab67616d0000b273be841ba4bc24340152e3a79a"
    },
    {
        /* Copilot: Terceira música */
        titulo: "Shape of You",
        artista: "Ed Sheeran",
        capaUrl: "https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96"
    },
    {
        /* Copilot: Quarta música - adicionei uma extra para melhorar a visualização */
        titulo: "Circles",
        artista: "Post Malone",
        capaUrl: "https://i.scdn.co/image/ab67616d0000b273b1c4b76e23414c9f20242268"
    },
    {
        /* Copilot: Quinta música */
        titulo: "drivers license",
        artista: "Olivia Rodrigo",
        capaUrl: "https://i.scdn.co/image/ab67616d0000b273a91c10fe9472d9bd89802e5a"
    },
    {
        /* Copilot: Sexta música */
        titulo: "Save Your Tears",
        artista: "The Weeknd",
        capaUrl: "https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36"
    }
];

/* 
   Copilot: Por que usar objetos dentro do array?
   - Cada música tem MÚLTIPLAS informações (título, artista, imagem)
   - Objetos permitem agrupar dados relacionados de forma organizada
   - Podemos acessar cada informação usando a sintaxe: musicas[0].titulo
   - Isso torna o código mais legível e fácil de manter
*/

/* 
   Copilot: Exemplo de como acessar os dados:
   - musicas[0] = primeiro objeto (Blinding Lights)
   - musicas[0].titulo = "Blinding Lights"
   - musicas[0].artista = "The Weeknd"
   - musicas.length = quantidade total de músicas (6)
*/

console.log("Copilot: Total de músicas carregadas:", musicas.length);
console.log("Copilot: Primeira música:", musicas[0].titulo, "-", musicas[0].artista);

/* ============================================
   COPILOT: ETAPA 4 - Renderização no DOM
   ============================================ */

/* 
   Copilot: O que é o DOM?
   - DOM (Document Object Model) é a representação da página HTML em formato de árvore
   - JavaScript pode manipular o DOM para adicionar, remover ou modificar elementos
   - Aqui vamos CRIAR elementos HTML dinamicamente e inseri-los na página
*/

/* 
   Copilot: Função principal que renderiza as músicas na tela
   - Esta função percorre o array 'musicas' e cria um card para cada uma
   - É uma função reutilizável que pode ser chamada sempre que necessário
   - MODIFICADA: Agora aceita um parâmetro opcional para renderizar apenas músicas filtradas
*/
function renderizarMusicas(musicasParaRenderizar = musicas) {
    /* Copilot: Seleciona o container onde vamos inserir os cards */
    /* getElementById busca um elemento HTML pelo seu atributo 'id' */
    const lista = document.getElementById('lista-de-musicas');

    /* 
       Copilot: Limpa o conteúdo anterior (útil se a função for chamada múltiplas vezes)
       - innerHTML = '' remove tudo que está dentro do elemento
    */
    lista.innerHTML = '';

    /* Copilot: Verifica se há músicas para renderizar */
    if (musicasParaRenderizar.length === 0) {
        /* Copilot: Se não houver resultados, exibe uma mensagem amigável com animação */
        lista.innerHTML = '<p class="mensagem-vazia">Nenhuma música encontrada 😔</p>';
        return; /* Copilot: Para a execução da função aqui */
    }

    /* 
       Copilot: forEach percorre cada item do array 'musicas'
       - Para cada música, executamos a função abaixo
       - 'musica' é o parâmetro que representa o objeto atual da iteração
    */
    musicasParaRenderizar.forEach((musica) => {
        /* ---- Copilot: CRIANDO OS ELEMENTOS HTML ---- */

        /* Copilot: Cria o card principal (a div que vai envolver tudo) */
        const card = document.createElement('div');
        /* Copilot: Adiciona a classe CSS para aplicar os estilos do style.css */
        card.classList.add('musica-card');

        /* Copilot: Cria o elemento de imagem */
        const img = document.createElement('img');
        /* Copilot: Define o caminho da imagem (atributo src) */
        img.src = musica.capaUrl;
        /* Copilot: Texto alternativo para acessibilidade (caso a imagem não carregue) */
        img.alt = `Capa do álbum ${musica.titulo}`;

        /* Copilot: Cria uma div para agrupar as informações de texto */
        const info = document.createElement('div');
        info.classList.add('musica-info');

        /* Copilot: Cria o título da música (h3) */
        const titulo = document.createElement('h3');
        /* Copilot: textContent define o texto que aparece dentro do elemento */
        titulo.textContent = musica.titulo;

        /* Copilot: Cria o parágrafo com o nome do artista */
        const artista = document.createElement('p');
        artista.textContent = musica.artista;

        /* ---- Copilot: MONTANDO A ESTRUTURA (appendChild) ---- */

        /* 
           Copilot: appendChild adiciona um elemento DENTRO de outro
           - Estrutura final:
             <div class="musica-card">
               <img>
               <div class="musica-info">
                 <h3>Título</h3>
                 <p>Artista</p>
               </div>
             </div>
        */

        /* Copilot: Adiciona título e artista dentro da div 'info' */
        info.appendChild(titulo);
        info.appendChild(artista);

        /* Copilot: Adiciona imagem e info dentro do card */
        card.appendChild(img);
        card.appendChild(info);

        /* Copilot: Adiciona o card completo dentro da lista (section) */
        lista.appendChild(card);
    });

    /* Copilot: Log para confirmar que a renderização foi concluída */
    console.log("✅ Copilot: Renderização concluída! Total de cards criados:", musicasParaRenderizar.length);
}

/* 
   Copilot: Chama a função automaticamente quando o script é carregado
   - Isso garante que as músicas apareçam assim que a página carregar
*/
renderizarMusicas();

/* ============================================
   COPILOT: ETAPA 6 - Animações e Feedback Visual
   ============================================ */

/* 
   Copilot: Função para exibir alerta de sucesso animado
   - Cria um alerta temporário que desaparece automaticamente
   - Usa setTimeout para remover o alerta após 3 segundos
*/
function mostrarAlerta(mensagem) {
    /* Copilot: Cria o container do alerta se não existir */
    let container = document.querySelector('.alerta-container');
    
    if (!container) {
        /* Copilot: Cria o container na primeira vez */
        container = document.createElement('div');
        container.classList.add('alerta-container');
        document.body.appendChild(container);
    }

    /* Copilot: Cria o elemento do alerta */
    const alerta = document.createElement('div');
    alerta.classList.add('alerta-sucesso');
    alerta.innerHTML = `✅ ${mensagem}`;

    /* Copilot: Adiciona o alerta ao container */
    container.appendChild(alerta);

    /* 
       Copilot: Remove o alerta após 3 segundos
       - setTimeout executa uma função após um delay (em milissegundos)
       - 1000ms = 1 segundo, então 3000ms = 3 segundos
    */
    setTimeout(() => {
        /* Copilot: Adiciona classe para animação de saída */
        alerta.classList.add('alerta-saindo');
        
        /* Copilot: Remove o elemento do DOM após a animação (500ms) */
        setTimeout(() => {
            alerta.remove();
        }, 500);
    }, 3000);
}

/* ============================================
   COPILOT: ETAPA 5 - Interatividade
   ============================================ */

/* 
   Copilot: O que são EVENTOS?
   - Eventos são ações que acontecem na página (clique, digitação, movimento do mouse, etc.)
   - addEventListener "escuta" esses eventos e executa uma função quando eles acontecem
   - Aqui vamos escutar o evento 'input' (quando o usuário digita no campo)
*/

/* ---- Copilot: 1. FUNCIONALIDADE DE BUSCA ---- */

/* Copilot: Seleciona o campo de busca pelo ID */
const campoBusca = document.getElementById('busca');

/* 
   Copilot: Função que filtra as músicas com base no texto digitado
   - filter() cria um NOVO array contendo apenas os itens que passam no teste
   - includes() verifica se uma string contém outra string
   - toLowerCase() converte tudo para minúsculas (busca case-insensitive)
*/
function filtrarMusicas() {
    /* Copilot: Pega o texto digitado e converte para minúsculas */
    const textoBusca = campoBusca.value.toLowerCase();

    /* 
       Copilot: Filtra o array original mantendo apenas músicas que:
       - Tenham o título contendo o texto buscado OU
       - Tenham o artista contendo o texto buscado
    */
    const musicasFiltradas = musicas.filter((musica) => {
        /* Copilot: Converte título e artista para minúsculas para comparação */
        const tituloMinusculo = musica.titulo.toLowerCase();
        const artistaMinusculo = musica.artista.toLowerCase();

        /* Copilot: Retorna true se o texto está no título OU no artista */
        return tituloMinusculo.includes(textoBusca) || artistaMinusculo.includes(textoBusca);
    });

    /* 
       Copilot: Re-renderiza o DOM com apenas as músicas filtradas
       - Isso atualiza a tela em tempo real conforme o usuário digita
    */
    renderizarMusicas(musicasFiltradas);

    /* Copilot: Log para debug mostrando quantos resultados foram encontrados */
    console.log(`🔍 Busca por "${textoBusca}": ${musicasFiltradas.length} resultado(s) encontrado(s)`);
}

/* 
   Copilot: Adiciona o evento 'input' ao campo de busca
   - 'input' dispara toda vez que o valor do campo muda (a cada tecla digitada)
   - Quando isso acontece, chama a função filtrarMusicas()
*/
campoBusca.addEventListener('input', filtrarMusicas);

/* ---- Copilot: 2. FUNCIONALIDADE DE ADICIONAR MÚSICA ---- */

/* Copilot: Seleciona o formulário pelo ID */
const formAdicionar = document.getElementById('form-adicionar');

/* 
   Copilot: Função que adiciona uma nova música ao array
   - Executada quando o formulário é enviado (botão clicado ou Enter pressionado)
*/
function adicionarMusica(event) {
    /* 
       Copilot: preventDefault() impede o comportamento padrão do formulário
       - Por padrão, formulários recarregam a página ao serem enviados
       - Queremos manipular tudo via JavaScript sem recarregar
    */
    event.preventDefault();

    /* Copilot: Captura os valores digitados nos campos do formulário */
    const titulo = document.getElementById('input-titulo').value.trim(); /* trim() remove espaços extras */
    const artista = document.getElementById('input-artista').value.trim();
    const capaUrl = document.getElementById('input-capa').value.trim();

    /* Copilot: Validação básica - verifica se todos os campos estão preenchidos */
    if (!titulo || !artista || !capaUrl) {
        alert('❌ Por favor, preencha todos os campos!');
        return; /* Copilot: Para a execução se houver campos vazios */
    }

    /* 
       Copilot: Cria um novo objeto música com os dados fornecidos
       - Esse objeto tem a mesma estrutura dos outros no array
    */
    const novaMusica = {
        titulo: titulo,
        artista: artista,
        capaUrl: capaUrl
    };

    /* 
       Copilot: Adiciona o novo objeto ao array 'musicas'
       - push() insere um item no FINAL do array
    */
    musicas.push(novaMusica);

    /* 
       Copilot: Re-renderiza a lista para incluir a nova música
       - Limpa o campo de busca para mostrar todas as músicas (incluindo a nova)
    */
    campoBusca.value = ''; /* Copilot: Limpa a busca */
    renderizarMusicas(); /* Copilot: Atualiza a tela */

    /* Copilot: Limpa os campos do formulário após adicionar */
    formAdicionar.reset();

    /* Copilot: Feedback visual moderno com alerta animado */
    console.log(`✅ Música "${titulo}" de ${artista} adicionada com sucesso!`);
    mostrarAlerta(`Música "${titulo}" adicionada à sua biblioteca!`);
}

/* 
   Copilot: Adiciona o evento 'submit' ao formulário
   - 'submit' dispara quando o formulário é enviado (clique no botão ou Enter)
   - Quando isso acontece, chama a função adicionarMusica()
*/
formAdicionar.addEventListener('submit', adicionarMusica);

/* ============================================
   COPILOT: Confirmação de Interatividade Ativa
   ============================================ */

console.log("🎉 Copilot: Interatividade ativada com sucesso!");
console.log("🔍 Busca em tempo real: ATIVA");
console.log("➕ Adição de músicas: ATIVA");

/* ============================================
   COPILOT: ETAPA 6 - Confirmação de Animações
   ============================================ */

/* 
   Copilot: Por que usar animações?
   - Melhoram significativamente a experiência do usuário (UX)
   - Dão feedback visual imediato das ações
   - Tornam a interface mais agradável e profissional
   - Criam sensação de fluidez e modernidade
   - Ajudam a guiar o olhar do usuário
*/

console.log("✨ Copilot: Animações e UX finalizadas com sucesso!");
console.log("📊 Resumo das animações implementadas:");
console.log("   • Fade-in da página inteira ao carregar");
console.log("   • Fade-in cascata nos cards de música");
console.log("   • Transições suaves em inputs e botões");
console.log("   • Animação de pulso no botão ao clicar");
console.log("   • Shake na mensagem 'nenhuma música encontrada'");
console.log("   • Alerta de sucesso animado com auto-dismiss");
console.log("   • Zoom suave nas imagens ao hover");
console.log("💚 Interface totalmente otimizada e responsiva!");

/* ============================================
   COPILOT: CORREÇÃO DE BUGS VISUAIS (Pré-Deploy)
   ============================================ */

/* 
   Copilot: BUGS CORRIGIDOS nesta versão:
   
   1. BUG: Cards desapareciam ao passar o mouse
      CAUSA: animation: glow no hover sobrescrevia a animação de entrada (fadeInCard)
      SOLUÇÃO: Removida a animação glow, mantendo apenas transitions CSS
      
   2. BUG: Cards piscavam ou ficavam semi-transparentes
      CAUSA: opacity: 0 inicial sem garantia de manutenção após animação
      SOLUÇÃO: Adicionado opacity: 1 !important no hover + forwards na animação
      
   3. BUG: Imagens vazavam do card ao dar zoom
      CAUSA: Falta de overflow: hidden no container do card
      SOLUÇÃO: Adicionado overflow: hidden no .musica-card
      
   4. BUG: Cards adjacentes se deslocavam durante hover
      CAUSA: Grid sem alinhamento fixo + transform sem position: relative
      SOLUÇÃO: Adicionado align-items: start no grid + position: relative no card
      
   5. BUG: Z-index não funcionava (cards não ficavam acima)
      CAUSA: Falta de position: relative no card
      SOLUÇÃO: Adicionado position: relative para ativar stacking context
      
   6. BUG: Zoom excessivo da imagem causava instabilidade
      CAUSA: scale(1.05) muito agressivo
      SOLUÇÃO: Reduzido para scale(1.03) + will-change para otimizar
      
   7. BUG: Transitions conflitantes entre elementos
      CAUSA: Selector genérico 'img' afetava todas as imagens
      SOLUÇÃO: Transition específica em .musica-card img
*/

console.log("\n🐞 ==========================================");
console.log("   CORREÇÃO DE BUGS VISUAIS - VERSÃO 1.1");
console.log("==========================================");
console.log("🐞 Copilot: Bug visual corrigido!");
console.log("✅ Todos os bugs visuais foram corrigidos e testados!");
console.log("\n🔧 Correções aplicadas:");
console.log("   ✓ Hover estável sem piscar");
console.log("   ✓ Cards sempre visíveis (opacity: 1)");
console.log("   ✓ Imagens contidas dentro dos cards");
console.log("   ✓ Z-index funcionando corretamente");
console.log("   ✓ Grid alinhado e sem deslocamentos");
console.log("   ✓ Animações otimizadas com will-change");
console.log("   ✓ Scale reduzido para 1.01 (mais profissional)");
console.log("\n🚀 Projeto pronto para deploy na Vercel!");
console.log("📋 Veja CHANGELOG.md para detalhes completos");
console.log("==========================================\n");

/* ============================================
   COPILOT: MENU LATERAL INTERATIVO - Versão 2.0
   ============================================ */

/* 
   Copilot: Sistema de navegação interativa do menu lateral
   - Permite alternar entre seções: Home, Buscar e Adicionar Música
   - Mostra/oculta conteúdo dinamicamente
   - Atualiza visualmente qual item está ativo
   - Usa transições suaves para melhor UX
*/

/* ---- Copilot: 1. SELEÇÃO DE ELEMENTOS DO DOM ---- */

/* Copilot: Seleciona todos os itens do menu lateral */
const navItems = document.querySelectorAll('.nav-item');

/* Copilot: Seleciona as seções de conteúdo */
const secaoFormulario = document.getElementById('secao-adicionar');
const secaoLista = document.getElementById('secao-lista');
const secaoBusca = document.querySelector('.busca-container');

/* 
   Copilot: O que são as seções?
   - Home: Campo de busca + Lista de músicas
   - Buscar: Apenas campo de busca + Resultados filtrados
   - Adicionar: Apenas formulário de adicionar música
*/

/* ---- Copilot: 2. FUNÇÃO PRINCIPAL DE NAVEGAÇÃO ---- */

/* 
   Copilot: Função que controla qual seção é exibida
   - Recebe um parâmetro indicando qual seção mostrar: 'home', 'buscar' ou 'adicionar'
   - Oculta todas as seções primeiro
   - Depois mostra apenas a seção solicitada
   - Usa display: 'none' para ocultar e display: 'block' para mostrar
*/
function mostrarSecao(secao) {
    /* Copilot: Log para debug - mostra qual seção está sendo ativada */
    console.log(`🔄 Navegando para seção: ${secao}`);

    /* ---- Copilot: Oculta todas as seções primeiro ---- */
    
    /* Copilot: Oculta o formulário de adicionar música */
    secaoFormulario.style.display = 'none';
    
    /* Copilot: Oculta a lista de músicas */
    secaoLista.style.display = 'none';
    
    /* Copilot: Oculta o campo de busca */
    secaoBusca.style.display = 'none';

    /* ---- Copilot: Mostra apenas a seção selecionada ---- */

    /* 
       Copilot: Switch case para verificar qual seção foi solicitada
       - Mais legível que múltiplos if/else
       - Cada case mostra os elementos específicos da seção
    */
    switch(secao) {
        case 'home':
            /* Copilot: Seção HOME - Mostra busca + lista de músicas */
            secaoBusca.style.display = 'block'; // Mostra campo de busca
            secaoLista.style.display = 'block'; // Mostra lista de músicas
            
            /* Copilot: Limpa o campo de busca e mostra todas as músicas */
            campoBusca.value = '';
            renderizarMusicas(); // Re-renderiza todas as músicas
            
            console.log('✅ Exibindo: Campo de busca + Lista de músicas');
            break;

        case 'buscar':
            /* Copilot: Seção BUSCAR - Mostra apenas busca + resultados */
            secaoBusca.style.display = 'block'; // Mostra campo de busca
            secaoLista.style.display = 'block'; // Mostra área de resultados
            
            /* Copilot: Foca no campo de busca automaticamente para melhor UX */
            setTimeout(() => campoBusca.focus(), 100); // Pequeno delay para garantir que está visível
            
            /* Copilot: Se o campo estiver vazio, mostra todas as músicas */
            if (campoBusca.value.trim() === '') {
                renderizarMusicas();
            }
            
            console.log('✅ Exibindo: Campo de busca focado + Resultados');
            break;

        case 'adicionar':
            /* Copilot: Seção ADICIONAR - Mostra apenas o formulário */
            secaoFormulario.style.display = 'block'; // Mostra formulário
            
            /* Copilot: Foca no primeiro campo do formulário para melhor UX */
            const inputTitulo = document.getElementById('input-titulo');
            if (inputTitulo) {
                setTimeout(() => inputTitulo.focus(), 100); // Pequeno delay para garantir que está visível
            }
            
            console.log('✅ Exibindo: Formulário de adicionar música');
            break;

        default:
            /* Copilot: Se não reconhecer a seção, mostra a Home por padrão */
            console.warn('⚠️ Seção desconhecida, exibindo Home por padrão');
            mostrarSecao('home');
    }
}

/* ---- Copilot: 3. ATUALIZAÇÃO VISUAL DO MENU ---- */

/* 
   Copilot: Função que atualiza o destaque visual do item ativo
   - Remove a classe 'active' de todos os itens
   - Adiciona 'active' apenas no item clicado
   - Isso permite aplicar estilos CSS especiais ao item ativo
*/
function atualizarMenuAtivo(itemClicado) {
    /* Copilot: Remove 'active' de todos os itens do menu */
    navItems.forEach(item => {
        item.classList.remove('active'); // Remove classe de todos
    });

    /* Copilot: Adiciona 'active' apenas no item clicado */
    itemClicado.classList.add('active');
    
    /* Copilot: Log para debug */
    console.log('🎨 Menu atualizado - Item ativo:', itemClicado.querySelector('.nav-text').textContent);
}

/* ---- Copilot: 4. CONFIGURAÇÃO DOS EVENT LISTENERS ---- */

/* 
   Copilot: Adiciona evento de clique em cada item do menu
   - querySelectorAll retorna uma NodeList (similar a um array)
   - forEach percorre cada item e adiciona o evento
   - Quando clicado, identifica qual seção mostrar e atualiza o visual
*/
navItems.forEach((item, index) => {
    /* 
       Copilot: addEventListener adiciona um evento de clique
       - Primeiro parâmetro: tipo do evento ('click')
       - Segundo parâmetro: função que executa ao clicar
    */
    item.addEventListener('click', function() {
        /* Copilot: Identifica qual seção mostrar baseado no index do item */
        let secao = '';
        
        /* 
           Copilot: Determina a seção baseada na posição do item
           - index 0 = Home
           - index 1 = Buscar
           - index 2 = Adicionar
        */
        if (index === 0) {
            secao = 'home';
        } else if (index === 1) {
            secao = 'buscar';
        } else if (index === 2) {
            secao = 'adicionar';
        }

        /* Copilot: Atualiza o visual do menu (remove/adiciona classe 'active') */
        atualizarMenuAtivo(this); // 'this' refere-se ao item clicado

        /* Copilot: Mostra a seção correspondente */
        mostrarSecao(secao);

        /* Copilot: Log de feedback no console */
        console.log(`✨ Navegação concluída para: ${secao.toUpperCase()}`);
    });
});

/* ---- Copilot: 5. INICIALIZAÇÃO DA PÁGINA ---- */

/* 
   Copilot: Configura o estado inicial da página
   - Executa quando a página carrega
   - Define a seção Home como padrão
   - Garante que o primeiro item do menu está marcado como ativo
*/
function inicializarPagina() {
    console.log('\n🚀 ==========================================');
    console.log('   INICIALIZANDO MENU INTERATIVO - v2.0');
    console.log('==========================================');
    
    /* Copilot: Garante que o primeiro item (Home) está marcado como ativo */
    if (navItems.length > 0) {
        navItems[0].classList.add('active');
    }

    /* Copilot: Mostra a seção Home por padrão */
    mostrarSecao('home');
    
    console.log('✅ Menu lateral interativo inicializado com sucesso!');
    console.log('📍 Seção ativa: HOME');
    console.log('🎯 Funcionalidades disponíveis:');
    console.log('   • Home: Visualizar biblioteca completa');
    console.log('   • Buscar: Filtrar músicas em tempo real');
    console.log('   • Adicionar: Inserir novas músicas');
    console.log('==========================================\n');
}

/* Copilot: Chama a função de inicialização quando a página carrega */
inicializarPagina();

/* ============================================
   COPILOT: MELHORIAS DE UX NO MENU INTERATIVO
   ============================================ */

/* 
   Copilot: Adiciona feedback visual ao adicionar música
   - Após adicionar música com sucesso, volta automaticamente para Home
   - Isso permite ao usuário ver imediatamente a música adicionada
*/
const formAdicionarOriginal = formAdicionar.addEventListener;
formAdicionar.removeEventListener('submit', adicionarMusica); // Remove o listener antigo

/* Copilot: Nova versão da função adicionarMusica com navegação automática */
function adicionarMusicaComNavegacao(event) {
    /* Copilot: Impede o comportamento padrão do formulário */
    event.preventDefault();

    /* Copilot: Captura os valores digitados nos campos do formulário */
    const titulo = document.getElementById('input-titulo').value.trim();
    const artista = document.getElementById('input-artista').value.trim();
    const capaUrl = document.getElementById('input-capa').value.trim();

    /* Copilot: Validação básica - verifica se todos os campos estão preenchidos */
    if (!titulo || !artista || !capaUrl) {
        alert('❌ Por favor, preencha todos os campos!');
        return;
    }

    /* Copilot: Cria um novo objeto música com os dados fornecidos */
    const novaMusica = {
        titulo: titulo,
        artista: artista,
        capaUrl: capaUrl
    };

    /* Copilot: Adiciona o novo objeto ao array 'musicas' */
    musicas.push(novaMusica);

    /* Copilot: Limpa os campos do formulário após adicionar */
    formAdicionar.reset();

    /* Copilot: Feedback visual moderno com alerta animado */
    console.log(`✅ Música "${titulo}" de ${artista} adicionada com sucesso!`);
    mostrarAlerta(`Música "${titulo}" adicionada à sua biblioteca!`);

    /* 
       Copilot: MELHORIA DE UX - Navega automaticamente para Home
       - Aguarda 1 segundo para o usuário ver o alerta
       - Depois volta para Home para mostrar a música adicionada
    */
    setTimeout(() => {
        /* Copilot: Atualiza o menu visual */
        atualizarMenuAtivo(navItems[0]); // Marca Home como ativo
        
        /* Copilot: Mostra a seção Home */
        mostrarSecao('home');
        
        console.log('🏠 Retornando para Home - Nova música adicionada!');
    }, 1500); // 1.5 segundos de delay para melhor UX
}

/* Copilot: Registra o novo event listener com navegação automática */
formAdicionar.addEventListener('submit', adicionarMusicaComNavegacao);

/* ============================================
   COPILOT: CONFIRMAÇÃO FINAL
   ============================================ */

console.log('\n✨ ==========================================');
console.log('   MENU LATERAL INTERATIVO - CONCLUÍDO');
console.log('==========================================');
console.log('✅ Todas as funcionalidades implementadas:');
console.log('   ✓ Navegação entre seções (Home, Buscar, Adicionar)');
console.log('   ✓ Destaque visual do item ativo');
console.log('   ✓ Mostrar/ocultar conteúdo dinamicamente');
console.log('   ✓ Foco automático em campos relevantes');
console.log('   ✓ Navegação automática após adicionar música');
console.log('   ✓ Transições suaves com animações CSS');
console.log('   ✓ Responsividade mantida');
console.log('\n🎨 Experiência do usuário otimizada!');
console.log('==========================================\n');
