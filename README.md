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

## Recursos de acessibilidade

O código inclui link para pular ao conteúdo, rótulos de formulário, indicadores visuais de foco, atributos ARIA, navegação por teclado no calendário e gerenciamento de foco ao abrir e fechar a demonstração. As animações consideram a preferência `prefers-reduced-motion`.

Esses recursos não substituem uma auditoria completa de acessibilidade ou testes com tecnologias assistivas.

## Estrutura de arquivos

```text
cortez-barber/
├── index.html
├── style.css
├── script.js
├── README.md
├── .gitignore
├── .nojekyll
└── assets/
    └── preview/
        ├── desktop.jpg
        ├── mobile.jpg
        ├── agendamento.jpg
        └── social-preview.jpg
```

## Executar localmente

Baixe o projeto pela opção **Code → Download ZIP** do repositório e extraia os arquivos. Sirva a pasta que contém `index.html` usando um servidor HTTP estático local.

Uma opção, caso **Python 3 já esteja instalado**, é abrir o terminal nessa pasta e executar:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Em instalações do Windows que utilizam o inicializador `py`, o comando equivalente é:

```bash
py -m http.server 8000 --bind 127.0.0.1
```

Depois, abra `http://127.0.0.1:8000` no navegador. Encerre o servidor com **Ctrl+C**. Esse servidor é apenas para desenvolvimento local, não para hospedagem pública; consulte a [documentação do Python](https://docs.python.org/3/library/http.server.html).

É necessário um navegador moderno, com JavaScript habilitado para utilizar o menu interativo e a simulação. Python é apenas uma opção de servidor local e **não é uma dependência do site**.

## Publicar no GitHub Pages

Mantenha os arquivos na pasta principal do repositório. Em **Settings → Pages**, configure:

| Campo | Valor |
| --- | --- |
| Source | Deploy from a branch |
| Branch | main, ou a branch que contém os arquivos |
| Folder | / (root) |

O arquivo `.nojekyll` sinaliza a publicação dos arquivos estáticos sem processamento pelo Jekyll. Após a implantação, use o endereço informado pelo GitHub Pages no campo **Website** do repositório.

Referência: [configurar a origem de publicação no GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Escopo e privacidade da demonstração

O formulário não solicita nome, telefone ou e-mail. As escolhas são usadas pela página para gerar a prévia e a confirmação simulada; não há código de envio dessas escolhas nem persistência em cookies, `localStorage` ou `sessionStorage`.

Isso descreve o comportamento da aplicação, não a infraestrutura de hospedagem. Quando hospedado no GitHub Pages, o endereço IP dos visitantes é registrado pelo GitHub para fins de segurança, conforme a [documentação do serviço](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection).

## Licença

Nenhuma licença de código aberto foi adicionada a este repositório.
