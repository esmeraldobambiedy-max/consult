# ContaClinic - Calculadora Financeira

## Descrição

Esta é uma aplicação web desenvolvida em React que implementa uma calculadora financeira completa. A aplicação permite calcular indicadores financeiros importantes como ponto de equilíbrio, capital de giro, ciclo de recebimento (DSO) e orçamento de caixa, além de fornecer dicas automáticas baseadas nos resultados.

## Funcionalidades

- **Cálculo de Indicadores Financeiros:**
  - Ponto de Equilíbrio
  - Capital de Giro
  - Ciclo de Recebimento (DSO)
  - Orçamento de Caixa

- **Visualização de Dados:**
  - Gráfico de pizza para fluxo de caixa
  - Interface responsiva para desktop e mobile

- **Dicas Automáticas:**
  - Sugestões baseadas nos resultados calculados
  - Alertas para situações que requerem atenção

- **Persistência de Dados:**
  - Os dados inseridos são salvos automaticamente no navegador
  - Não há perda de informações ao recarregar a página

- **Exportação para PDF:**
  - Geração de relatórios em PDF com os resultados
  - Inclusão das dicas automáticas no relatório

## Como Executar a Aplicação

### Pré-requisitos

- Node.js (versão 14 ou superior)
- npm (geralmente instalado junto com o Node.js)

### Instalação e Execução

1. **Navegue até o diretório da aplicação:**
   ```bash
   cd financial-calculator-app
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Execute a aplicação em modo de desenvolvimento:**
   ```bash
   npm start
   ```

4. **Acesse a aplicação:**
   - Abra seu navegador e vá para `http://localhost:3000`
   - A aplicação será carregada automaticamente

### Compilação para Produção

Para criar uma versão otimizada para produção:

```bash
npm run build
```

Os arquivos compilados estarão na pasta `build/` e podem ser servidos por qualquer servidor web.

## Como Usar a Calculadora

1. **Preencha os campos:**
   - Custos Fixos (R$)
   - Margem de Contribuição (%)
   - Ativos Circulantes (R$)
   - Passivos Circulantes (R$)
   - Contas a Receber (R$)
   - Receita Média Diária (R$)
   - Entradas de Caixa (Mês) (R$)
   - Saídas de Caixa (Mês) (R$)

2. **Clique em "Calcular":**
   - Os resultados serão exibidos automaticamente
   - Um gráfico de pizza mostrará a distribuição do fluxo de caixa
   - Dicas automáticas aparecerão se aplicáveis

3. **Exporte o relatório:**
   - Clique em "Exportar PDF com Dicas" para gerar um relatório
   - O arquivo PDF será baixado automaticamente

## Estrutura do Projeto

```
financial-calculator-app/
├── public/                 # Arquivos públicos
├── src/                   # Código fonte
│   ├── App.js            # Componente principal
│   ├── FinancialCalculator.js  # Componente da calculadora
│   ├── index.css         # Estilos globais
│   └── index.js          # Ponto de entrada
├── build/                # Arquivos compilados (após npm run build)
├── package.json          # Dependências e scripts
└── README_USUARIO.md     # Este arquivo
```

## Dependências Principais

- **React**: Framework para interface de usuário
- **Recharts**: Biblioteca para gráficos
- **jsPDF**: Geração de arquivos PDF
- **jspdf-autotable**: Tabelas para jsPDF

## Observações Importantes

- A aplicação salva automaticamente os dados inseridos no navegador
- A funcionalidade de exportação para PDF pode apresentar problemas em alguns navegadores
- A interface é responsiva e funciona bem em dispositivos móveis
- Todos os cálculos são realizados em tempo real conforme os dados são inseridos

## Suporte

Para questões técnicas ou problemas com a aplicação, verifique:
1. Se todas as dependências foram instaladas corretamente
2. Se o Node.js está na versão adequada
3. Se não há conflitos de porta (a aplicação usa a porta 3000 por padrão)

## Licença

Esta aplicação foi desenvolvida com base no código fornecido e é destinada para uso educacional e profissional.

