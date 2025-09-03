# Next Store - E-commerce Product Page

Uma aplicação de e-commerce desenvolvida com Next.js que apresenta páginas de produtos, carrinho de compras e API backend integrada.

## 🚀 Funcionalidades

### Página de Produto
- ✅ Exibição de foto, nome, preço e descrição do produto
- ✅ Botão "Adicionar ao carrinho" funcional
- ✅ Simulação visual de preço promocional (preço original riscado)
- ✅ Design responsivo e profissional

### Carrinho de Compras
- ✅ Sidebar deslizante com resumo dos produtos
- ✅ Exibição de produtos, quantidades e subtotal
- ✅ Funcionalidade para remover itens do carrinho
- ✅ Contador de itens no ícone do carrinho
- ✅ Animações suaves de entrada/saída

### Backend/API
- ✅ `GET /api/products` - Lista todos os produtos disponíveis
- ✅ `GET /api/products/:id` - Retorna dados detalhados de um produto
- ✅ `POST /api/cart/add` - Adiciona produto ao carrinho
- ✅ `GET /api/cart` - Retorna itens do carrinho
- ✅ `DELETE /api/cart` - Remove itens do carrinho

### Funcionalidades Extras
- 🏠 Página inicial com catálogo de produtos
- 🔍 Página 404 personalizada
- 🎨 Design system consistente com cores customizadas
- 📱 Interface totalmente responsiva

## 🛠️ Tecnologias Utilizadas

- **Next.js 15** (App Router)
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **Lucide React** - Ícones
- **Node.js** - Backend integrado

## 📦 Como Rodar o Projeto Localmente

### Pré-requisitos
- Node.js 18+ instalado
- npm, yarn, pnpm ou bun

### Instalação

1. **Clone o repositório:**
```bash
git clone <url-do-repositorio>
cd nextjs-ecommerce-product
```

2. **Instale as dependências:**
```bash
npm install
# ou
yarn install
# ou
pnpm install
```

3. **Execute o servidor de desenvolvimento:**
```bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
```

4. **Abra no navegador:**
   - Acesse [http://localhost:3000](http://localhost:3000)

## 📁 Estrutura do Projeto

```
src/
├── app/                    # App Router do Next.js
│   ├── api/               # Endpoints da API
│   │   ├── products/      # API de produtos
│   │   └── cart/          # API do carrinho
│   ├── product/[id]/      # Páginas dinâmicas de produto
│   ├── globals.css        # Estilos globais
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx          # Página inicial
│   └── not-found.tsx     # Página 404
├── components/            # Componentes reutilizáveis
│   ├── ui/               # Componentes de UI
│   ├── CartSidebar.tsx   # Componente do carrinho
│   └── header.tsx        # Cabeçalho da aplicação
├── data/                 # Dados mockados
│   └── products.ts       # Lista de produtos
├── lib/                  # Utilitários
│   └── cart.ts          # Lógica do carrinho
└── types/               # Definições de tipos TypeScript
    └── index.ts         # Tipos principais
```

## 🎯 Endpoints da API

### Produtos
- `GET /api/products` - Lista todos os produtos
- `GET /api/products/:id` - Retorna produto específico

### Carrinho
- `GET /api/cart` - Retorna itens do carrinho
- `POST /api/cart/add` - Adiciona item ao carrinho
- `DELETE /api/cart?productId=:id` - Remove item do carrinho

## 🎨 Design System

- **Cores principais:** Dark Purple (#4C2C69)
- **Tipografia:** Inter
- **Componentes:** Cards, botões, sidebar, animações

## 📱 Responsividade

A aplicação é totalmente responsiva e funciona em:
- 📱 Mobile (320px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)

## 🚀 Deploy

O projeto pode ser facilmente deployado em plataformas como:
- Vercel (recomendado para Next.js)
- Netlify
- Railway
- Heroku

---

**Desenvolvido com ❤️ para demonstrar habilidades Full Stack com Next.js e TypeScript.**
