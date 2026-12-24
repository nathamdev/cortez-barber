# Cortez Barber

**Seu estilo. Sua assinatura.**

Landing page responsiva de uma barbearia fictícia, desenvolvida com **HTML, CSS e JavaScript**, com identidade visual em tons escuros e dourados e uma experiência interativa de simulação de agendamento.

![Página inicial da Cortez Barber em uma tela de desktop](assets/preview/desktop.jpg)

> **Projeto conceitual de portfólio.** A marca, os serviços e os depoimentos apresentados são fictícios. A demonstração não envia mensagens, não consulta uma agenda real e não realiza reservas.

## Demonstração

O endereço da versão publicada deve ser consultado no campo **Website**, na seção **About** deste repositório.

<!-- Depois de ativar o GitHub Pages, este parágrafo pode ser substituído por um link direto para a URL real da demonstração. -->

## Sobre o projeto

A proposta é apresentar uma experiência digital para uma barbearia, combinando uma página de apresentação de serviços com um fluxo demonstrativo de agendamento.

A interface reúne abertura da marca, catálogo de serviços, apresentação do conceito, depoimentos explicitamente fictícios e chamadas para experimentar o formulário. O foco está na composição visual, na adaptação entre tamanhos de tela e nas interações implementadas com recursos nativos do navegador.

## Funcionalidades

| Recurso | Implementação |
| --- | --- |
| Layout responsivo | Reorganização de seções, cartões e formulário em diferentes larguras de tela. |
| Navegação | Menu compacto no celular, links internos e indicação da seção ativa. |
| Agendamento demonstrativo | Seleção de serviço, período e data opcional em uma janela modal. |
| Calendário | Navegação entre meses, suporte a teclado e bloqueio de datas anteriores ao dia atual, com referência em `America/Sao_Paulo`. |
| Prévia da mensagem | Texto atualizado conforme as escolhas feitas, sem integração com WhatsApp ou serviços de envio. |
| Limpeza das escolhas | Reinicialização do formulário ao fechar a demonstração ou utilizar o botão de recomeçar. |
| Movimento | Animações de entrada e faixa contínua, com tratamento para a preferência de movimento reduzido. |

## Tecnologias e organização

| Tecnologia | Uso no projeto |
| --- | --- |
| [HTML](index.html) | Estrutura da página, formulário, elemento `<dialog>` e gráficos SVG incorporados. |
| [CSS](style.css) | Variáveis de estilo, Grid, Flexbox, media queries e animações. |
| [JavaScript](script.js) | Menu, calendário, prévia da mensagem, estado da demonstração e animações por visibilidade. |

O site não utiliza frameworks, gerenciador de pacotes ou etapa de compilação. Não há servidor de aplicação, banco de dados ou API externa de agendamento. As imagens desta documentação são prévias da interface; o site utiliza os gráficos incorporados ao HTML e ao CSS.

## Prévia da experiência

### Simulação de agendamento

![Janela de simulação de agendamento com serviço, período e prévia da mensagem](assets/preview/agendamento.jpg)

### Interface no celular

<p align="center">
  <img src="assets/preview/mobile.jpg" width="300" alt="Página inicial em uma tela estreita, com menu compacto e botão inferior de agendamento">
</p>

As prévias mostram a interface renderizada em navegador com tamanhos de tela simulados. Elas não representam uma certificação de compatibilidade com todos os navegadores ou aparelhos.
