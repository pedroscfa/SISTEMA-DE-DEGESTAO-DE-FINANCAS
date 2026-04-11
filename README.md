# Aeon Ledger — Atelier Wealth

> **Dashboard de gestão financeira em Vue.js com Vite e arquitetura SPA.**
> Migrado para uma aplicação moderna e testável com Vue 3, Vue Router e Vite.

---

## Visão Geral

O **Aeon Ledger** é uma aplicação de gestão financeira privada que agora roda como uma **Single Page Application (SPA)** em Vue 3. A navegação foi migrada para o **Vue Router**, e a interface usa CSS global para o layout principal.

### Estado atual

- ✅ Projeto convertido para **Vue 3 + Vite**
- ✅ Rotas: `/`, `/expenses`, `/analysis`, `/goals`
- ✅ Testes unitários com **Jest** e **@vue/test-utils**
- ✅ Arquivos antigos do site estático movidos para `archived/`
- ✅ `index.html` é o único ponto de entrada da aplicação

---

## Como iniciar

### Instalar dependências
```bash
npm install
```

### Servidor de desenvolvimento
```bash
npm run dev
```

Acesse a aplicação em:

- `http://localhost:5173` (ou a porta indicada pelo Vite)

### Build de produção
```bash
npm run build
```

### Preview de produção
```bash
npm run preview
```

### Executar testes
```bash
npm test
```

---

## Estrutura atual do projeto

```
SISTEMA-DE-GESTAO-DE-FINANCAS/
│
├── index.html              # Ponto de entrada da SPA
├── package.json           # Dependências e scripts do projeto
├── vite.config.js         # Configuração do Vite
├── jest.config.cjs        # Configuração do Jest
├── babel.config.cjs       # Configuração do Babel para testes
├── .gitignore
│
├── src/
│   ├── main.js            # Entrada Vue
│   ├── App.vue            # Layout principal com sidebar e router-view
│   ├── router.js          # Rotas Vue Router
│   └── views/
│       ├── Home.vue
│       ├── Expenses.vue
│       ├── Analysis.vue
│       └── Goals.vue
│
├── css/
│   ├── global.css         # Estilos globais e layout principal
│   ├── expenses.css       # Estilos específicos de Expenses
│   ├── analysis.css       # Estilos específicos de Analysis
│   └── goals.css          # Estilos específicos de Goals
│
├── assets/                # Imagens e ícones usados pela aplicação
│
├── js/                    # Testes Jest e testes de unidade para Vue
│   ├── main.test.js
│   ├── expenses.test.js
│   ├── analysis.test.js
│   └── goals.test.js
│
└── archived/              # Arquivos antigos da versão Vanilla JS
    ├── analysis.html
    ├── expenses.html
    ├── goals.html
    ├── analysis.js
    ├── expenses.js
    ├── goals.js
    └── README.md
```

---

## Stack técnica

| Camada | Tecnologia |
|---|---|
| **Framework** | Vue 3 |
| **Router** | Vue Router 4 |
| **Build** | Vite |
| **Testes** | Jest, @vue/test-utils, @vue/vue3-jest |
| **CSS** | CSS3 Vanilla + variáveis customizadas |
| **PWA** | manifest.json + Service Worker |

---

## Rodando localmente

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
3. Abra o link indicado no terminal.

---

## Testes

O projeto possui testes para os componentes Vue principais:

- `js/main.test.js`
- `js/expenses.test.js`
- `js/analysis.test.js`
- `js/goals.test.js`

Execute todos com:
```bash
npm test
```

---

## Notas sobre arquivos arquivados

A pasta `archived/` contém os arquivos antigos do site estático em Vanilla JS. Eles foram preservados apenas para referência histórica e não fazem parte da aplicação Vue atual.

---

## State Management com Pinia

O projeto usa **Pinia** para gerenciamento de estado reativo. Uma store básica `finance.js` foi configurada com:

- **Estado**: saldo, despesas, metas
- **Getters**: totais calculados, progresso das metas
- **Ações**: adicionar/remover despesas, atualizar metas

### Exemplo de uso em um componente:

```javascript
import { useFinanceStore } from '@/stores/finance'

export default {
  setup() {
    const financeStore = useFinanceStore()

    const addExpense = () => {
      financeStore.addExpense({
        description: 'Nova despesa',
        amount: 50.00,
        category: 'food'
      })
    }

    return {
      balance: financeStore.balance,
      totalExpenses: financeStore.totalExpenses,
      addExpense
    }
  }
}
```

---

## Próximos passos sugeridos

- [ ] Extrair componentes reutilizáveis para sidebar, topbar e cards
- [ ] Migrar estilos de `css/` para componentes scoped ou CSS Modules
- [ ] Adicionar persistência local com `localStorage` ou backend
- [ ] Implementar dados reais via API ou mock JSON
- [ ] Habilitar autenticação e rotas protegidas

---

## Licença

Projeto proprietário — **Atelier Wealth Private Banking**.  
Todos os direitos reservados © 2026.
