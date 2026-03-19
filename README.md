# Orveta — Gerador de Orçamentos

Sistema front-end para criação de orçamentos profissionais com exportação em PDF.

---

## 🚀 Como rodar

### Pré-requisitos
- **Node.js** v18+ instalado → https://nodejs.org

### Passo a passo

```bash
# 1. Instalar dependências
npm install

# 2. Rodar em modo de desenvolvimento
npm run dev

# 3. Abrir no navegador
# http://localhost:5173
```

### Build para produção
```bash
npm run build
npm run preview
```

---

## 📁 Estrutura do projeto

```
orveta/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Cabeçalho com navegação
│   │   ├── Hero.jsx            # Tela inicial / landing
│   │   ├── QuoteForm.jsx       # Formulário de dados do cliente
│   │   ├── ServicesList.jsx    # Lista dinâmica de serviços
│   │   ├── ServiceRow.jsx      # Linha individual de serviço
│   │   ├── ActionBar.jsx       # Botões de ação (salvar, PDF, limpar)
│   │   ├── SavedQuotes.jsx     # Painel de orçamentos salvos
│   │   └── Toast.jsx           # Notificações temporárias
│   ├── hooks/
│   │   └── useQuoteStorage.js  # Hook para LocalStorage
│   ├── utils/
│   │   ├── formatters.js       # Formatação de moeda, data, telefone
│   │   └── pdfGenerator.js     # Geração do PDF com jsPDF
│   ├── styles/
│   │   └── globals.css         # Estilos globais + Tailwind
│   ├── App.jsx                 # Componente raiz
│   └── main.jsx                # Entry point
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## ✨ Funcionalidades

| Feature | Descrição |
|---|---|
| 📋 Formulário | Nome, telefone, descrição, data automática |
| ➕ Serviços dinâmicos | Adicionar/remover serviços com cálculo em tempo real |
| 💰 Máscaras | Formatação R$ e telefone automáticas |
| 📄 PDF profissional | Layout elegante com tabela, totais e número do orçamento |
| 💾 LocalStorage | Salvar, carregar e excluir orçamentos localmente |
| ✅ Validação | Campos obrigatórios com notificação de erro |
| 📱 Responsivo | Funciona em celular e desktop |
| 🔌 Offline | Funciona sem internet após carregado |

---

## 🛠 Tecnologias

- **React 18** + **Vite** — UI e build tool
- **Tailwind CSS** — Design responsivo
- **jsPDF** + **jspdf-autotable** — Geração de PDF no navegador
- **Lucide React** — Ícones
- **LocalStorage** — Persistência de dados sem backend
