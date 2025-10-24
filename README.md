# 🎵 Music Player - Projeto de Desenvolvimento Web

![Versão](https://img.shields.io/badge/versão-1.2-green)
![Status](https://img.shields.io/badge/status-pronto%20para%20deploy-success)
![Bugs](https://img.shields.io/badge/bugs-0%20conhecidos-brightgreen)
![Design](https://img.shields.io/badge/design-premium-blue)

## 📖 Sobre o Projeto

Este é um projeto acadêmico desenvolvido para a disciplina de **Desenvolvimento Web**. O objetivo é criar um site completo utilizando **HTML5**, **CSS3** e **JavaScript puro**, seguindo as melhores práticas de desenvolvimento profissional.

O projeto simula um **player de músicas** inspirado no design moderno do Spotify, com funcionalidades interativas e animações suaves.

---

## 🚀 Funcionalidades

✅ **Listagem de músicas** - Exibição dinâmica de cards com informações das músicas  
✅ **Busca em tempo real** - Filtro por título ou artista enquanto você digita  
✅ **Adicionar músicas** - Formulário para incluir novas músicas à biblioteca  
✅ **Design responsivo** - Funciona perfeitamente em desktop, tablet e mobile  
✅ **Animações modernas** - Transições suaves e efeitos visuais estilo Spotify  
✅ **Feedback visual** - Alertas animados e mensagens interativas  

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura semântica da página
- **CSS3** - Estilização moderna com animações e responsividade
- **JavaScript (ES6+)** - Lógica de interação e manipulação do DOM
- **Git** - Versionamento de código
- **Vercel** - Deploy e hospedagem

---

## 📂 Estrutura do Projeto

```
devweb-projeto-victor/
│
├── index.html          # Página principal (estrutura HTML)
├── style.css           # Estilos e animações (CSS)
├── app.js              # Lógica e interatividade (JavaScript)
├── README.md           # Documentação do projeto
└── CHANGELOG.md        # Histórico de versões e correções
```

---

## 🎨 Design e UX

O projeto foi desenvolvido com foco em:

- **Interface moderna premium** inspirada no Spotify Premium
- **Glassmorphism** - Efeitos de vidro fosco com backdrop-filter
- **Paleta de cores refinada** com tons escuros e verde neon (#1ed760)
- **Gradientes complexos** em backgrounds, cards e botões
- **Sombras múltiplas** para profundidade e efeito 3D
- **Animações suaves** com cubic-bezier personalizado
- **Tipografia aprimorada** com letter-spacing otimizado
- **Responsividade total** usando CSS Grid e Flexbox
- **Acessibilidade** com atributos ARIA e textos alternativos

### ✨ Refinamentos Visuais (v1.2):

- ✅ Background radial com verde neon sutil
- ✅ Header com glassmorphism e text-shadow
- ✅ Campo de busca com efeito glass e neon focus
- ✅ Cards com gradientes sutis e bordas luminosas
- ✅ Hover premium com lift effect e múltiplas sombras
- ✅ Imagens com border-radius maior e shadows profundas
- ✅ Formulário com inputs glass e botão com gradiente vibrante
- ✅ Footer com glassmorphism e borda verde sutil
- ✅ Alerta de sucesso premium com múltiplos efeitos

---

## 💻 Como Executar Localmente

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/seu-usuario/devweb-projeto-victor.git
   ```

2. **Entre na pasta do projeto:**
   ```bash
   cd devweb-projeto-victor
   ```

3. **Abra o arquivo `index.html` no navegador:**
   - Clique duas vezes no arquivo, ou
   - Use um servidor local (ex: Live Server no VS Code)

---

## ✅ Checklist de Testes Visuais

Antes do deploy, verifique se:

- [ ] **Cards aparecem com fade-in suave ao carregar**
- [ ] **Cards NÃO desaparecem ao passar o mouse**
- [ ] **Hover eleva o card sem deslocar cards adjacentes**
- [ ] **Imagens não vazam do card ao dar zoom**
- [ ] **Campo de busca filtra em tempo real**
- [ ] **Formulário de adicionar músicas funciona**
- [ ] **Alerta de sucesso aparece e desaparece automaticamente**
- [ ] **Site é responsivo (mobile, tablet, desktop)**
- [ ] **Console mostra mensagens de confirmação**
- [ ] **Nenhum erro no console do navegador**

---

## 🌐 Deploy na Vercel

O projeto está pronto para ser publicado na **Vercel**:

1. Faça commit e push para o GitHub
2. Acesse [vercel.com](https://vercel.com)
3. Importe o repositório do GitHub
4. A Vercel fará o deploy automaticamente

**Link do projeto:** [Em breve]

---

## 📚 Aprendizados

Durante o desenvolvimento deste projeto, foram aplicados conceitos de:

- Manipulação do **DOM** com JavaScript
- **Eventos** e interatividade (addEventListener)
- Arrays e objetos em JavaScript
- **CSS Grid** e **Flexbox** para layouts responsivos
- **Keyframes** e animações CSS
- Boas práticas de código e comentários explicativos

---

## 👨‍💻 Autor

**Victor Rodrigues**  
Estudante de Desenvolvimento Web  

---

## 📄 Licença

Este projeto foi desenvolvido para fins educacionais como parte da disciplina de Desenvolvimento Web.

---

## 🎯 Próximas Melhorias (Opcional)

- [ ] Persistência de dados com LocalStorage
- [ ] Modo claro/escuro (toggle)
- [ ] Player de áudio funcional
- [ ] Integração com API do Spotify
- [ ] Sistema de favoritos

---

## 🐞 Bugs Corrigidos (Pré-Deploy)

### Versão 1.1 - Correções Visuais

✅ **Bug #1: Cards desapareciam ao hover**
- **Problema:** Animação `glow` sobrescrevia a animação de entrada
- **Solução:** Removida animação conflitante, mantendo apenas transitions

✅ **Bug #2: Cards piscavam ou ficavam semi-transparentes**
- **Problema:** `opacity: 0` inicial sem garantia de manutenção
- **Solução:** `opacity: 1 !important` no hover + `forwards` na animação

✅ **Bug #3: Imagens vazavam do card ao zoom**
- **Problema:** Falta de `overflow: hidden`
- **Solução:** Adicionado overflow no container do card

✅ **Bug #4: Cards adjacentes se deslocavam**
- **Problema:** Grid sem alinhamento fixo
- **Solução:** `align-items: start` no grid

✅ **Bug #5: Z-index não funcionava**
- **Problema:** Falta de `position: relative`
- **Solução:** Adicionado position para ativar stacking context

✅ **Bug #6: Zoom excessivo causava instabilidade**
- **Problema:** `scale(1.05)` muito agressivo
- **Solução:** Reduzido para `scale(1.03)` + `will-change`

✅ **Bug #7: Transitions conflitantes**
- **Problema:** Selector genérico afetava todas as imagens
- **Solução:** Transition específica em `.musica-card img`

---

**⭐ Se gostou do projeto, deixe uma estrela no repositório!**
