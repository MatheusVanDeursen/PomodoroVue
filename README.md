# Pomodoro Vue

Um aplicativo de Pomodoro focado em produtividade, usabilidade tátil e excelência arquitetural no Front-end. 

Este projeto nasceu da vontade de criar uma ferramenta de gestão de tempo onde a experiência do usuário (UX) e o feedback visual fossem impecáveis. Para alcançar esse nível de fluidez, a aplicação foi projetada para rodar **100% no navegador (Client-Side)**, eliminando tempos de carregamento e dependências externas.

## 🎯 A Ideia e o Propósito

Ferramentas de foco não devem gerar ansiedade ou exigir configurações complexas. Inspirado em designs táteis (como o aplicativo Forest), o núcleo deste Pomodoro é o seu **Dial Circular Interativo**. Em vez de digitar números, o usuário desliza o relógio fisicamente para definir seu tempo, reduzindo a carga cognitiva e tornando o preparo para o trabalho uma interação agradável.

Além do cronômetro, o aplicativo conta com gestão local de tarefas e um histórico de sessões, garantindo que o usuário tenha um controle completo de sua produtividade diária em um único painel.

## 📐 Princípios Arquiteturais

A base de código foi estruturada no paradigma de **Single Page Application (SPA)** utilizando Vue 3 (Composition API), seguindo padrões rigorosos de engenharia de software:

* **Zero Back-end:** A única fonte de verdade da aplicação é a memória do navegador (`localStorage`). Não há APIs, bancos de dados ou requisições de rede.
* **Modularidade Extrema (Dumb vs. Smart Components):** Separação estrita entre a interface e a regra de negócio.
  * **Componentes (`/components`):** São peças visuais "burras". Eles não sabem de onde vêm os dados; apenas recebem propriedades (`props`) e emitem eventos (`emits`).
  * **Composables (`/composables`):** Atuam como o "Back-end no navegador". O `useTimer.js`, por exemplo, realiza todos os cálculos trigonométricos e matemáticos do tempo, de forma totalmente agnóstica à interface.
* **Design Orientado a Tokens (Themeable):** O sistema não possui cores "chumbadas" em seus componentes. Uma engine centralizada de tema injeta as cores dinamicamente, permitindo que a transição de um estado de "Foco" para "Pausa" altere organicamente toda a atmosfera da interface.
* **Sandbox Development:** O projeto inclui uma rota de "Caixa de Areia" (`/sandbox`), um ambiente isolado onde cada botão, input ou relógio pode ser renderizado e testado individualmente (semelhante ao Storybook), garantindo que modificações visuais nunca quebrem a lógica do aplicativo principal.

## 🧩 Principais Funcionalidades

1. **Timer Interativo (Dial):** Controle deslizante circular em SVG para definição orgânica do tempo.
2. **Resiliência a Abas Inativas:** O motor de tempo baseia-se em *timestamps* absolutos (`Date.now()`), garantindo que o tempo continue exato mesmo se o navegador suspender a aba para economizar memória.
3. **Gestão de Tarefas (Drag & Drop):** Lista de To-Do integrada com reordenação física e salvamento instantâneo.
4. **Histórico Local:** Resumo diário de sessões e tempo focado.