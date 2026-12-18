# Manutenção do perfil

O `README.md` preserva os textos do perfil. Parágrafos e seções usam a tipografia nativa do GitHub, alinhada à esquerda, sem quebras de linha forçadas ou espaçadores em SVG. As imagens têm versões clara e escura, selecionadas pelo tema do GitHub.

- `profile/intro-*.svg`: cabeçalho compacto e sem moldura, com nome e descrição em gradiente animado. Os textos continuam editáveis dentro dos SVGs.
- As 16 tecnologias usam imagens individuais de 36 × 36 px em duas linhas. A largura dos ícones não aumenta com a tela.
- `assets/icons/`: ícones locais usados diretamente no README, com a licença do projeto.
- `profile/pacman-*.svg`: animações geradas com o calendário de contribuições de Gustav0Luiz. A primeira versão usa o calendário público obtido do GitHub em 18/12/2026 (UTC).
- `scripts/generate-pacman.mjs`: baixa e verifica por SHA-256 uma revisão fixa do gerador e produz as duas animações. Requer Node.js 20 ou superior.

## Publicar

Faça commit e push dos arquivos para a branch `main`. O workflow **Update Pac-Man** roda no primeiro push que incluir sua configuração e depois diariamente às 06:23 UTC (03:23 em Brasília). Também pode ser executado em **Actions → Update Pac-Man → Run workflow**.

O workflow usa apenas o `GITHUB_TOKEN` automático, sem token pessoal e sem WakaTime. Ele atualiza os dois SVGs na própria branch, então o README também funciona antes da primeira execução. Caso uma regra de proteção impeça commits do bot, consulte a falha em Actions; os SVGs existentes continuarão visíveis.

## Referências e créditos

- Inspiração visual: [Lealwbs/Lealwbs](https://github.com/Lealwbs/Lealwbs). Layout e cabeçalho deste perfil foram criados para Gustavo Ribeiro.
- Ícones: [LelouchFR/skill-icons](https://github.com/LelouchFR/skill-icons), distribuídos conforme a licença em `assets/icons/LICENSE`. As marcas pertencem aos respectivos titulares.
- Pac-Man: [abozanona/pacman-contribution-graph](https://github.com/abozanona/pacman-contribution-graph), revisão `70945878b1118303b37b88060fc7145e1a57d7b1`. O script usa diretamente a biblioteca de renderização, sem o envio de analytics ou pontuações do wrapper da action.
