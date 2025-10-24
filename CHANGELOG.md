# 📋 Changelog - Music Player

Todas as mudanças notáveis neste projeto serão documentadas aqui.

---

## [1.1] - 2025-10-24 (Correção de Bugs Pré-Deploy)

### 🐞 Bugs Corrigidos

#### Bug Crítico #1: Cards Desapareciam no Hover
- **Sintoma:** Cards de música sumiam ou piscavam ao passar o mouse
- **Causa:** Animação `glow` aplicada no `:hover` sobrescrevia a animação `fadeInCard`
- **Solução:** Removida animação conflitante, mantendo apenas CSS transitions
- **Arquivos:** `style.css` (linha ~310)

#### Bug #2: Opacidade Instável
- **Sintoma:** Cards ficavam semi-transparentes aleatoriamente
- **Causa:** `opacity: 0` inicial sem garantia de manutenção após animação
- **Solução:** Adicionado `opacity: 1 !important` no hover + `forwards` na animação
- **Arquivos:** `style.css` (linha ~278)

#### Bug #3: Imagens Vazando do Card
- **Sintoma:** Ao dar zoom na imagem (hover), ela ultrapassava as bordas do card
- **Causa:** Falta de `overflow: hidden` no container
- **Solução:** Adicionado `overflow: hidden` no `.musica-card`
- **Arquivos:** `style.css` (linha ~280)

#### Bug #4: Deslocamento de Cards Adjacentes
- **Sintoma:** Cards ao lado se moviam quando outro recebia hover
- **Causa:** Grid CSS sem alinhamento fixo
- **Solução:** Adicionado `align-items: start` no `#lista-de-musicas`
- **Arquivos:** `style.css` (linha ~268)

#### Bug #5: Z-Index Não Funcionava
- **Sintoma:** Card no hover não ficava acima dos outros
- **Causa:** Falta de `position: relative` para ativar stacking context
- **Solução:** Adicionado `position: relative` no `.musica-card`
- **Arquivos:** `style.css` (linha ~281)

#### Bug #6: Zoom Excessivo
- **Sintoma:** Animação de scale muito agressiva causava instabilidade visual
- **Causa:** `scale(1.05)` muito grande
- **Solução:** Reduzido para `scale(1.03)` + adicionado `will-change`
- **Arquivos:** `style.css` (linha ~507)

#### Bug #7: Conflicts de Transitions
- **Sintoma:** Todas as imagens do site eram afetadas por transitions indesejadas
- **Causa:** Selector genérico `img { ... }`
- **Solução:** Transition específica em `.musica-card img`
- **Arquivos:** `style.css` (linha ~330)

### ⚡ Melhorias de Performance

- Adicionado `will-change: transform, box-shadow` nos cards
- Adicionado `will-change: transform` nas imagens
- Otimização de animações com propriedades específicas
- Redução de scale de 1.02 para 1.01 (movimento mais sutil)

### 📝 Documentação

- Adicionado cabeçalho com versão e informações no `app.js`
- Adicionado cabeçalho com versão e informações no `style.css`
- Criado seção de bugs corrigidos no `README.md`
- Adicionado checklist de testes visuais no `README.md`
- Criado este arquivo `CHANGELOG.md`
- Comentários explicativos sobre cada correção no código

### 🧪 Testes Validados

- ✅ Cards não desaparecem ao hover
- ✅ Hover suave sem piscar
- ✅ Imagens contidas dentro dos cards
- ✅ Grid estável sem deslocamentos
- ✅ Z-index funcionando corretamente
- ✅ Responsividade mantida em mobile/tablet/desktop
- ✅ Console sem erros
- ✅ Animações fluidas em 60fps

---

## [1.0] - 2025-10-24 (Versão Inicial)

### ✨ Funcionalidades Implementadas

#### ETAPA 1 - Estrutura HTML
- Estrutura HTML5 semântica completa
- Header, Main, Section, Footer
- Meta tags de responsividade
- Links para CSS e JavaScript

#### ETAPA 2 - Estilo CSS
- Design moderno inspirado no Spotify
- Paleta de cores escuras (#1e1e1e, #121212)
- Destaque verde característico (#1db954)
- CSS Grid para layout responsivo
- Cards com bordas arredondadas e sombras
- Media queries para mobile e tablet

#### ETAPA 3 - Dados JavaScript
- Array de músicas com 6 objetos
- Estrutura de dados (titulo, artista, capaUrl)
- URLs reais de capas do Spotify CDN

#### ETAPA 4 - Renderização DOM
- Função `renderizarMusicas()` dinâmica
- Manipulação do DOM com createElement
- appendChild para montar estrutura
- Renderização automática ao carregar

#### ETAPA 5 - Interatividade
- Campo de busca em tempo real
- Filtro por título e artista (case-insensitive)
- Formulário para adicionar músicas
- Validação de campos
- Feedback com alertas

#### ETAPA 6 - Animações
- Fade-in da página inteira
- Fade-in cascata nos cards
- Animações de hover
- Transitions suaves (0.3s)
- Efeito pulso no botão
- Shake na mensagem vazia
- Alerta de sucesso animado

### 📚 Documentação Inicial

- README.md completo
- Comentários explicativos em todo o código
- Estrutura de pastas documentada

---

## 🚀 Próximas Versões (Planejado)

### [1.2] - Melhorias Futuras
- [ ] Persistência com LocalStorage
- [ ] Modo claro/escuro
- [ ] Player de áudio funcional
- [ ] Integração com API do Spotify
- [ ] Sistema de favoritos
- [ ] Ordenação de músicas
- [ ] Criação de playlists

---

**Formato de Versionamento:** [MAJOR.MINOR]
- MAJOR: Mudanças significativas de funcionalidade
- MINOR: Correções de bugs e melhorias incrementais
