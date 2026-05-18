# 🌍 ClimateMap - Mapeamento de Mudanças Climáticas

Uma página inicial profissional e interativa para um aplicativo de mapeamento de mudanças climáticas em tempo real.

## 📋 Características

✅ **Visualização Interativa de Mapa** - Mapa global com Leaflet.js mostrando estações de monitoramento  
✅ **Dashboard de Dados** - Métricas em tempo real (temperatura, umidade, vento, CO₂)  
✅ **Navegação por Regiões** - Seletor para visualizar dados de diferentes regiões do mundo  
✅ **Gráficos de Tendências** - Tendência de temperatura e emissões de CO₂  
✅ **Sistema de Login** - Modal simples para autenticação de usuários  
✅ **Design Responsivo** - Interface adaptável para desktop, tablet e mobile  
✅ **Design Científico/Profissional** - Paleta de cores e tipografia adequadas  

## 📁 Estrutura de Arquivos

```
Prototipo/
├── index.html           # Página principal
├── css/
│   └── style.css        # Estilos globais
├── js/
│   ├── script.js        # Funcionalidade principal (mapa, modal, eventos)
│   └── charts.js        # Gráficos com Chart.js
├── assets/              # Pasta para imagens e recursos futuros
└── README.md            # Este arquivo
```

## 🚀 Como Usar

### Abrir Localmente

1. Clone ou baixe este repositório
2. Abra o arquivo `index.html` em um navegador moderno
3. Explore as diferentes seções

### Requisitos

- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Conexão com internet (para CDN das bibliotecas)

### Bibliotecas Utilizadas

- **Leaflet.js** - Mapas interativos
- **Chart.js** - Gráficos de dados
- **OpenStreetMap** - Dados de mapas

## 🎨 Seções da Página

### 1. **Hero Section**
- Título principal impactante
- Subtítulo descritivo
- Botões de ação
- Cards com estatísticas globais

### 2. **Dashboard**
- Seletor de regiões (Global, Américas, Europa, África, Ásia, Oceania)
- 6 cards de métricas climáticas:
  - 🌡️ Temperatura Média
  - 💧 Umidade
  - 💨 Velocidade do Vento
  - ☁️ Cobertura de Nuvens
  - 🌊 Nível do Mar
  - 🎯 Índice de Qualidade do Ar
- 2 gráficos interativos:
  - Tendência de temperatura
  - Emissões de CO₂ por região

### 3. **Mapa Interativo**
- Mapa global com Leaflet
- Marcadores circulares com cores baseadas em temperatura
- Popups informativos ao clicar
- Controles de zoom e reset

### 4. **About**
- Informações sobre a plataforma
- 4 cards descritivos
- Seção de missão

### 5. **Footer**
- Links rápidos
- Informações de contato
- Links para redes sociais

## 🎛️ Funcionalidades JavaScript

### `script.js`
- Inicialização do mapa Leaflet
- Controles do mapa (zoom, reset)
- Modal de login
- Seletor de regiões
- Atualização de dados por região
- Scroll suave

### `charts.js`
- Gráfico de temperatura com 2 eixos Y
- Gráfico de emissões de CO₂
- Atualização dinâmica de dados

## 🔧 Personalização

### Alterar Cores
Edite as variáveis CSS em `css/style.css`:
```css
:root {
    --primary: #1e3a8a;
    --secondary: #0ea5e9;
    --accent: #06b6d4;
    /* ... outras cores */
}
```

### Adicionar Regiões
1. Abra `js/script.js`
2. Localize o objeto `regionData`
3. Adicione uma nova entrada com dados climáticos

### Adicionar Marcadores no Mapa
1. Abra `js/script.js`
2. Edite o array `regions` na função `initializeMap()`

## 📊 Dados de Exemplo

Os dados exibidos são valores de exemplo para fins de prototipagem. Para integração com dados reais, você pode:

1. Conectar a uma API de meteorologia (OpenWeatherMap, WeatherAPI, etc.)
2. Integrar dados do NOAA ou NASA
3. Implementar um backend próprio

## 🔐 Login

- Email: qualquer email válido
- Senha: qualquer senha
- Botão "Conectar" no navbar

*Nota: O sistema de login é apenas um protótipo. Implemente autenticação real no backend.*

## 📱 Responsividade

A aplicação é totalmente responsiva:
- ✅ Desktop (1200px+)
- ✅ Tablet (768px - 1199px)
- ✅ Mobile (até 767px)

## 🌐 Navegação

Use o navbar para navegar entre seções, ou clique nos botões de ação para scroll automático.

## 🚦 Próximos Passos

- [ ] Integração com API real de dados climáticos
- [ ] Sistema de autenticação backend
- [ ] Banco de dados para usuários
- [ ] Histórico de dados climáticos
- [ ] Alertas e notificações
- [ ] Exportação de relatórios
- [ ] Modo escuro
- [ ] Multilíngue

## 💬 Suporte

Para dúvidas ou sugestões sobre o projeto, entre em contato com a equipe.

## 📄 Licença

Este projeto é fornecido como protótipo educacional.

---

**Criado em:** 2026  
**Versão:** 1.0.0
