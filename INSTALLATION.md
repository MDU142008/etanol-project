# 🚀 Guia de Instalação - Calculadora de Combustível

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js**: Versão 18.0.0 ou superior
  - Download: [nodejs.org](https://nodejs.org/)
  - Verificar: `node --version`

- **npm**: Geralmente vem com Node.js
  - Verificar: `npm --version`
  - Ou use **yarn**: `npm install -g yarn`

- **Git**: Para clonar o repositório
  - Download: [git-scm.com](https://git-scm.com/)
  - Verificar: `git --version`

## 🔧 Instalação Passo a Passo

### 1️⃣ Clone o Repositório
```bash
# Via HTTPS
git clone https://github.com/seu-usuario/fuel-calculator.git

# Via SSH (se configurado)
git clone git@github.com:seu-usuario/fuel-calculator.git

# Entre no diretório
cd fuel-calculator
```

### 2️⃣ Instale as Dependências
```bash
# Com npm (recomendado)
npm install

# Ou com yarn
yarn install
```

### 3️⃣ Execute o Projeto
```bash
# Modo desenvolvimento
npm run dev

# Ou com yarn
yarn dev
```

### 4️⃣ Acesse a Aplicação
Abra seu navegador e acesse: **http://localhost:3000**

## 🏗️ Scripts Disponíveis

```bash
# 🔧 Desenvolvimento
npm run dev          # Inicia servidor de desenvolvimento
npm run type-check   # Verifica tipos TypeScript

# 🏭 Produção
npm run build        # Gera build de produção
npm run start        # Inicia servidor de produção

# 🔍 Qualidade de Código  
npm run lint         # Executa ESLint
```

## 📦 Dependências Principais

### 🚀 Core Framework
```json
{
  "next": "^14.2.0",           // Framework React com SSR
  "react": "^18.3.0",          // Biblioteca de UI
  "react-dom": "^18.3.0"       // DOM bindings para React
}
```

### 🎨 UI e Styling
```json
{
  "tailwindcss": "^3.4.0",     // CSS utility-first
  "framer-motion": "^11.0.0",  // Animações
  "clsx": "^2.1.0",            // Utilitário para classes CSS
  "tailwind-merge": "^2.2.0"   // Merge de classes Tailwind
}
```

### 📊 Visualização de Dados
```json
{
  "chart.js": "^4.4.0",        // Biblioteca de gráficos
  "react-chartjs-2": "^5.2.0"  // Wrapper React para Chart.js
}
```

### 🔧 Desenvolvimento
```json
{
  "typescript": "^5.3.0",      // Tipagem estática
  "eslint": "^8.57.0",         // Linting
  "autoprefixer": "^10.4.0",   // CSS autoprefixer
  "postcss": "^8.4.0"          // CSS processor
}
```

## 🌍 Configuração de Ambiente

### Variáveis de Ambiente (Opcional)
Crie um arquivo `.env.local` na raiz do projeto:

```bash
# .env.local
NEXT_PUBLIC_APP_NAME="Calculadora de Combustível"
NEXT_PUBLIC_APP_VERSION="1.0.0"

# Para integração futura com APIs de preços
# FUEL_PRICES_API_KEY=your_api_key_here
```

## 🐛 Solução de Problemas

### ❌ Erro: "Module not found"
```bash
# Limpe cache e reinstale
rm -rf node_modules package-lock.json
npm install
```

### ❌ Erro: "Port 3000 already in use"
```bash
# Use uma porta diferente
npm run dev -- -p 3001

# Ou encontre e mate o processo na porta 3000
lsof -ti:3000 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :3000   # Windows
```

### ❌ Erro: "TypeScript errors"
```bash
# Verifique os tipos
npm run type-check

# Se persistir, delete .next e rebuilde
rm -rf .next
npm run dev
```

### ❌ Erro: "Tailwind styles not loading"
```bash
# Certifique-se que PostCSS está configurado
# Verifique se tailwind.config.ts está correto
# Reinicie o servidor de desenvolvimento
```

## 📱 Build para Produção

### 🏭 Gerar Build
```bash
# Gerar build otimizado
npm run build

# Testar build localmente
npm run start
```

### 📊 Analisar Bundle
```bash
# Adicione ao package.json para análise de bundle
npm install --save-dev @next/bundle-analyzer

# Configure no next.config.js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})
```

## 🚀 Deploy

### Vercel (Recomendado)
```bash
# Instale Vercel CLI
npm install -g vercel

# Deploy
vercel

# Deploy de produção
vercel --prod
```

### Netlify
```bash
# Build command: npm run build
# Publish directory: .next
```

### Docker
```dockerfile
# Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🔄 Atualizações

### Atualizar Dependências
```bash
# Verificar dependências desatualizadas
npm outdated

# Atualizar todas
npm update

# Atualizar Next.js especificamente
npm install next@latest react@latest react-dom@latest
```

## 🆘 Suporte

### 📞 Onde Buscar Ajuda
- **Documentação Next.js**: [nextjs.org/docs](https://nextjs.org/docs)
- **Documentação Tailwind**: [tailwindcss.com/docs](https://tailwindcss.com/docs)
- **GitHub Issues**: Para bugs específicos do projeto
- **Community Discord**: Para discussões gerais

### 🐛 Reportar Problemas
Ao reportar bugs, inclua:
- Versão do Node.js (`node --version`)
- Sistema operacional
- Passos para reproduzir
- Mensagens de erro completas
- Screenshots se relevante

---

**✅ Pronto! Sua calculadora de combustível está funcionando!**

🎉 **Próximos passos:**
1. Explore a interface da aplicação
2. Teste os cálculos com diferentes valores
3. Verifique a responsividade em diferentes dispositivos
4. Personalize cores e estilos no `tailwind.config.ts`