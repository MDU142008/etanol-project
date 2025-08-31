# 🚗 Calculadora de Combustível

Uma aplicação Next.js moderna para calcular e comparar custos de combustível entre gasolina, diesel e etanol.

## ✨ Características

### 🎯 Funcionalidades Principais
- **Cálculo Preciso**: Comparação detalhada entre gasolina, diesel e etanol
- **Interface Intuitiva**: Design responsivo com gradiente preto-verde
- **Destaque Sustentável**: Foco especial nas vantagens do etanol
- **Visualizações**: Gráficos interativos para análise visual
- **Dados Atualizados**: Baseado em pesquisa real de preços

### 🛠️ Tecnologias Utilizadas
- **Next.js 14+** com App Router
- **TypeScript** para type safety
- **Tailwind CSS** para styling responsivo
- **Framer Motion** para animações suaves
- **Chart.js** para visualizações de dados
- **React Hook Form** para gerenciamento de formulários

## 🏗️ Estrutura do Projeto

```
fuel-calculator/
├── app/                    # App Router (Next.js 14+)
│   ├── globals.css        # Estilos globais e Tailwind
│   ├── layout.tsx         # Layout principal da aplicação
│   └── page.tsx           # Página inicial
│
├── components/             # Componentes React modulares
│   ├── ui/                # Componentes base reutilizáveis
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   └── index.ts
│   ├── FuelCalculatorForm.tsx  # Formulário de entrada
│   ├── FuelComparison.tsx      # Comparação visual dos 3 combustíveis
│   ├── EthanolHighlight.tsx    # Destaque especial para etanol
│   ├── ResultsChart.tsx        # Gráficos de comparação
│   └── index.ts
│
├── hooks/                  # Hooks personalizados
│   ├── useFuelCalculator.ts    # Hook principal para cálculos
│   └── index.ts
│
├── lib/                    # Utilitários e lógica de negócio
│   ├── fuel-calculator.ts      # Lógica de cálculo
│   ├── utils.ts               # Funções auxiliares
│   └── index.ts
│
├── types/                  # Definições TypeScript
│   ├── fuel.ts            # Interfaces relacionadas a combustível
│   └── index.ts
│
├── styles/                 # Configurações de estilo
├── public/                 # Assets estáticos
└── [arquivos de config]    # package.json, tailwind.config.ts, etc.
```

## 📊 Dados da Pesquisa

### Preços Base (pesquisa de mercado)
- **Gasolina**: R$ 6,15/L (rendimento: 12 km/L)
- **Diesel**: R$ 6,06/L (rendimento: 14 km/L) 
- **Etanol**: R$ 4,12/L (rendimento: 7-8 km/L)

## 🚀 Como Usar

### Instalação
```bash
# Clone o repositório
git clone [url-do-repo]
cd fuel-calculator

# Instale as dependências
npm install

# Execute em desenvolvimento
npm run dev

# Abra http://localhost:3000
```

### Scripts Disponíveis
```bash
npm run dev        # Servidor de desenvolvimento
npm run build      # Build de produção
npm run start      # Servidor de produção
npm run lint       # Verificação de linting
npm run type-check # Verificação de tipos
```

## 🎨 Componentes Principais

### 1. FuelCalculatorForm
- Formulário de entrada com validação
- Campos para distância e preços dos combustíveis
- Configurações avançadas de rendimento
- Botões de ação e reset

### 2. FuelComparison
- Cards comparativos dos 3 combustíveis
- Destaque visual para melhor opção
- Informações de economia e eficiência
- Animações com Framer Motion

### 3. EthanolHighlight
- Destaque especial para o etanol
- Informações sobre sustentabilidade
- Vantagens ambientais e econômicas
- Badge dinâmico quando é melhor opção

### 4. ResultsChart
- Gráfico de rosca para distribuição de custos
- Gráfico de barras para consumo
- Tabela detalhada com todos os dados
- Insights automáticos da análise

## ⚙️ Funcionalidades Técnicas

### Hook useFuelCalculator
```typescript
const {
  input,           // Dados de entrada
  results,         // Resultados calculados
  errors,          // Erros de validação
  isCalculating,   // Estado de carregamento
  updateInput,     // Atualizar campo
  calculate,       // Executar cálculo
  reset,          // Limpar formulário
  isValid,        // Validação completa
  bestOption      // Melhor opção encontrada
} = useFuelCalculator();
```

### Validação e Cálculo
- Validação em tempo real dos campos
- Cálculo preciso baseado em eficiência
- Comparação automática entre opções
- Cálculo de economia e percentuais

## 🌟 Características de UX/UI

### Design System
- **Paleta**: Gradiente preto-verde sustentável
- **Tipografia**: Inter font para legibilidade
- **Componentes**: Sistema consistente de UI
- **Responsividade**: Mobile-first design

### Animações
- **Framer Motion**: Transições suaves entre estados
- **Loading States**: Feedback visual durante cálculos
- **Micro-interactions**: Hover effects e feedback

### Acessibilidade
- **ARIA Labels**: Suporte completo a screen readers
- **Contraste**: Cores com contraste adequado
- **Navegação**: Suporte completo via teclado
- **Reduce Motion**: Respeito às preferências do usuário

## 🔧 Configuração Avançada

### Customização de Dados
```typescript
// lib/fuel-calculator.ts
export const DEFAULT_FUEL_DATA = {
  gasoline: { name: 'Gasolina', price: 6.15, efficiency: 12 },
  diesel: { name: 'Diesel', price: 6.06, efficiency: 14 },
  ethanol: { name: 'Etanol', price: 4.12, efficiency: 7.5 }
};
```

### Personalização de Tema
```typescript
// tailwind.config.ts - Cores personalizáveis
theme: {
  extend: {
    colors: {
      primary: { /* tons de verde */ },
      dark: { /* tons escuros */ }
    }
  }
}
```

## 📱 Responsividade

- **Mobile**: Layout otimizado para smartphones
- **Tablet**: Adaptação para telas médias
- **Desktop**: Experiência completa em telas grandes
- **Print**: Suporte para impressão dos resultados

## 🔮 Futuras Melhorias

### Funcionalidades Planejadas
- [ ] Histórico de cálculos
- [ ] Comparação de múltiplas viagens
- [ ] Integração com APIs de preços em tempo real
- [ ] Calculadora para veículos híbridos/elétricos
- [ ] Modo offline com PWA
- [ ] Compartilhamento de resultados

### Melhorias Técnicas
- [ ] Testes unitários com Jest
- [ ] Testes E2E com Playwright
- [ ] Análise de performance com Lighthouse
- [ ] SEO otimizado para todas as páginas

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para detalhes.

## 🤝 Contribuição

Contribuições são bem-vindas! Por favor, leia o guia de contribuição antes de submeter PRs.

---

**Desenvolvido com 💚 para promover escolhas sustentáveis de combustível**