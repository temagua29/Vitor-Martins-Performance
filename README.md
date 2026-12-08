# Vitor Martins Performance

**Disciplina constrói resultados.** Landing page de consultoria fitness online para uma marca fictícia, concebida como peça de portfólio comercial. A experiência leva o visitante do método de trabalho à comparação dos planos, à recomendação pelo quiz e ao contato.

## Identidade visual

Direção esportiva e brutalista com preto `#0D0D0D`, branco suave `#F1F1ED`, vermelho `#FF3B30`, superfícies `#242424` e cinza `#929292`. Barlow Condensed estrutura os títulos, Manrope compõe o texto e Space Mono identifica números e indicadores. As fontes são locais e suas licenças OFL estão em `assets/fonts/`.

As fotografias de campanha são ilustrações geradas com a ferramenta integrada ImageGen e convertidas em WebP. Os briefs foram um retrato horizontal de atleta sentado no lado direito de uma academia escura, com luz diagonal vermelha, e uma folha editorial com cenas de rosca com halter, levantamento terra e cordas navais. O espaço em Sobre é reservado à fotografia real.

## Desenvolvimento local

HTML5, CSS3 e JavaScript Vanilla. CSS Grid, Flexbox, propriedades personalizadas e Intersection Observer. O projeto dispensa dependências de execução e build. Sirva a raiz por HTTP para carregar os módulos JavaScript. Por exemplo, com Python disponível:

```sh
python -m http.server 8080
```

Abra `http://localhost:8080`.

- `index.html` contém a estrutura semântica, o conteúdo e os metadados de SEO.
- `css/style.css` define o sistema visual e `css/responsive.css` concentra os pontos de quebra e o movimento reduzido.
- `js/config.js` centraliza planos, valores, mensagem inicial, canais de contato e dados profissionais.
- `js/quiz.js` controla perguntas, respostas, validação, progresso e resultado.
- `js/script.js` ativa menu mobile, cards de preços, contato, pausador da faixa e animações de entrada.

## Quiz e contato

O quiz registra objetivo, experiência, frequência, local de treino e período de acompanhamento em memória. Os CTAs dos objetivos pré-selecionam a primeira resposta. O visitante pode voltar e editar as respostas ou reiniciar o questionário. A duração da última resposta determina o plano comercial exibido. Os demais dados personalizam o resumo enviado na mensagem.

| Período | Plano | Valor demonstrativo |
| --- | --- | --- |
| 30 dias | Mensal | R$ 149 |
| 90 dias | Trimestral | R$ 397 |
| 180 dias | Semestral | R$ 697 |

Configure `whatsapp` com DDI, DDD e número, somente dígitos. Preencha `instagram` com a URL do perfil e `email` com o endereço. Com o número configurado, os CTAs de plano e o quiz abrem o WhatsApp com mensagens específicas, prontas para revisão e envio. O modo inicial exibe a prévia local da mensagem. O quiz tem finalidade comercial e não pede dados de saúde.

## Publicação no Cloudflare Pages

1. Envie os arquivos para um repositório com `index.html` na raiz, ou use o pacote para Direct Upload.
2. Para integração com Git, crie um projeto Pages, selecione o repositório e a branch de produção. Selecione o preset **None**, deixe o comando de build vazio e informe `.` como diretório de saída. Se a pasta do projeto estiver dentro de um monorepo, selecione-a no campo de diretório raiz.
3. Para Direct Upload, escolha um projeto Pages e carregue o ZIP com `index.html` na raiz do arquivo.
4. Para uso comercial, substitua os dados demonstrativos, os contatos, a fotografia de apresentação e as credenciais. Atualize a política para refletir a operação publicada.

[Guia de HTML estático do Cloudflare Pages](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/) · [Guia de Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/)

## Preparação com skills

As três chamadas de `npx skills add` falharam na preparação porque o executável `npx` não estava disponível. A documentação pública orientou hierarquia editorial, tokens visuais, semântica, foco por teclado e controle de movimento.

[Taste Skill](https://github.com/Leonxlnx/taste-skill) · [Vercel Web Interface Guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) · [Brutalism Design System](https://github.com/bergside/awesome-design-skills/tree/main/skills/brutalism)


## Validação local

Chrome em cinco larguras de viewport (320, 390, 768, 1024 e 1440 px). Foram verificados os três resultados do quiz, a navegação entre etapas, a validação, o reinício, os links de objetivo, as mensagens de contato, o menu mobile, o FAQ e a redução de movimento.

Lighthouse 13.7.0 em servidor HTTP local, com os perfis mobile e desktop.

| Categoria | Mobile | Desktop |
| --- | ---: | ---: |
| Desempenho | 95 | 100 |
| Acessibilidade | 100 | 100 |
| Boas práticas | 100 | 100 |
| SEO | 100 | 100 |
| Navegação por agentes | 100 | 100 |
