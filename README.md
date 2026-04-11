# Aeon Ledger — Atelier Wealth

> **Dashboard de gestão financeira privada com arquitetura PWA e design mobile-first.**  
> Desenvolvido para o ecossistema *Atelier Wealth Private Banking*.

---

## Visão Geral

O **Aeon Ledger** é um web-app financeiro de alto padrão que permite ao usuário acompanhar portfólio, despesas, análises patrimoniais e objetivos de longo prazo. O projeto segue uma arquitetura **PWA (Progressive Web App)**, garantindo experiência nativa tanto no navegador quanto instalado diretamente no dispositivo móvel.

### Características principais

- 📱 **Mobile-first** — layout responsivo com bottom navigation e FAB para mobile; sidebar e grid para desktop
- 🔌 **Instalável** — Service Worker + `manifest.json` completo para instalação via Chrome/Edge/Safari
- ⚡ **Offline-ready** — estratégia Cache-first com fallback de navegação
- ♿ **Acessível** — uso de `aria-labels`, `roles`, navegação por teclado e `aria-pressed`
- 🎨 **Design system** — paleta teal *Atelier Wealth*, CSS Custom Properties, metodologia BEM

---

## Páginas

| Página | Arquivo | Descrição |
|---|---|---|
| **Overview** | `index.html` | Portfólio consolidado, fluxo de caixa, entrada manual e reservas |
| **Expenses** | `expenses.html` | Adição rápida, busca editorial, histórico e controle de despesas |
| **Analysis** | `analysis.html` | Fluxo de caixa mensal, comparativo semanal, movimentações recentes |
| **Goals** | `goals.html` | Objetivos financeiros, metas, insights de alocação e conquistas |

---

## Estrutura do Projeto

```
SISTEMA-GESTAO-FINANCEIRA/
│
├── index.html              # Página principal (Overview)
├── expenses.html           # Controle de despesas
├── analysis.html           # Análise patrimonial
├── goals.html              # Objetivos e metas
│
├── manifest.json           # PWA manifest (ícones, shortcuts, display)
├── sw.js                   # Service Worker (cache-first, offline)
│
├── css/
│   ├── global.css          # Design system global (index)
│   ├── expenses.css        # Estilos da página Expenses
│   ├── analysis.css        # Estilos da página Analysis
│   └── goals.css           # Estilos da página Goals
│
├── js/
│   ├── main.js             # Script da página Overview
│   ├── expenses.js         # Script de Expenses (chips, filtros, form)
│   ├── analysis.js         # Script de Analysis (IntersectionObserver, SVG)
│   └── goals.js            # Script de Goals (ring progress, barras)
│
└── assets/
    ├── img/
    │   └── apartment.png   # Imagem do objetivo "Apartamento Novo"
    └── icons/
        ├── icon-96.png     # Ícone PWA 96×96
        ├── icon-192.png    # Ícone PWA 192×192
        └── icon-512.png    # Ícone PWA 512×512
```

---

## Stack Técnica

| Camada | Tecnologia |
|---|---|
| **Markup** | HTML5 semântico |
| **Estilo** | CSS3 Vanilla — Custom Properties, Flexbox, Grid |
| **Scripts** | JavaScript ES6+ (Vue JS) |
| **Tipografia** | [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts |
| **PWA** | Web App Manifest + Service Worker (Cache API) |
| **Metodologia CSS** | BEM (*Block-Element-Modifier*) |
| **Responsividade** | Mobile-first com `@media (min-width)` |

---

## Responsividade

O projeto usa uma abordagem **mobile-first** rigorosa:

| Breakpoint | Layout |
|---|---|
| `< 768px` | Bottom navigation · FAB button · Cards em coluna única |
| `768px–1023px` | Tablet — layout intermediário |
| `≥ 1024px` | Sidebar fixa · Topbar · Grid de 2+ colunas |

Cada página possui **duas versões de layout no mesmo HTML**, controladas por `display: none` via media queries — sem duplicação de lógica de negócio.

---

## PWA — Instalação

### No computador (Chrome / Edge)
1. Abra `index.html` em um servidor local (ex: **Live Server** do VS Code)
2. Clique no ícone de instalação na barra de endereço
3. Confirme "Instalar"

### No celular (Android / iOS)
1. Acesse a URL do servidor pelo browser
2. Android: menu → "Adicionar à tela inicial"
3. iOS: botão Compartilhar → "Adicionar à tela de início"

> **Nota:** O Service Worker exige que a aplicação seja servida via `http://` ou `https://`. Abrir diretamente com `file://` não ativa as funcionalidades PWA.

---

## Executar Localmente

### Opção 1 — Live Server (VS Code)
```bash
# Instale a extensão "Live Server" no VS Code
# Clique com o botão direito em index.html → "Open with Live Server"
```

### Opção 2 — Python (qualquer SO)
```bash
# Python 3
python -m http.server 3000

# Acesse: http://localhost:3000
```

### Opção 3 — Node.js
```bash
npx -y serve .

# Acesse: http://localhost:3000
```

---

## Design System

### Paleta de Cores

| Token | Hex | Uso |
|---|---|---|
| `--color-teal-900` | `#0d2e2b` | Background de cards escuros |
| `--color-teal-800` | `#133b37` | Sidebar, botões primários, bottom nav ativo |
| `--color-teal-600` | `#1e5c55` | Ícones e destaques |
| `--color-teal-400` | `#2a9d8f` | Barras de progresso, bordas ativas |
| `--color-teal-300` | `#4cc9bc` | Labels e labels em cards escuros |
| `--color-green-accent` | `#3ddc97` | Badges positivos, tendências de alta |
| `--color-red-accent` | `#e05252` | Despesas, tendências de queda |

### Convenção BEM
```css
/* Bloco */
.goal-item-card { }

/* Elemento */
.goal-item-card__title { }
.goal-item-card__bar-fill { }

/* Modificador */
.goal-item-card--completed { }
.bottom-nav__item.is-active { }
```

---

## Próximos Passos

- [ ] **Dados dinâmicos** — substituir conteúdo estático por chamadas a uma API REST ou mock via `fetch`
- [ ] **Persistência local** — salvar transações e metas com `localStorage` / `IndexedDB`
- [ ] **Gráficos interativos** — migrar SVGs estáticos para **Chart.js** ou **D3.js**
- [ ] **Componentização** — extrair `<sidebar>` e `<bottom-nav>` para Web Components reutilizáveis
- [ ] **Autenticação** — integração com OAuth 2.0 ou JWT para acesso seguro
- [ ] **Notificações push** — alertas de metas e vencimentos via Push API
- [ ] **Temas** — suporte a dark/light mode via `prefers-color-scheme`

---

## Licença

Projeto proprietário — **Atelier Wealth Private Banking**.  
Todos os direitos reservados © 2026.
