# Manutenção do perfil

O `README.md` preserva os textos do perfil. As imagens têm versões clara e escura, selecionadas pelo tema do GitHub.

- `profile/hero-*.svg`: nome e descrição com gradiente animado. Os textos continuam editáveis dentro dos SVGs.
- `assets/tech-row-*.svg`: 16 tecnologias, em duas linhas com rótulos. Os SVGs incorporam os ícones e não dependem de um serviço de imagens.
- `assets/icons/`: ícones originais para futuras alterações, com a licença do projeto.
- `profile/pacman-*.svg`: animações geradas com o calendário de contribuições de Gustav0Luiz. A primeira versão usa o calendário público obtido do GitHub em 18/12/2026 (UTC).
- `scripts/generate-pacman.mjs`: baixa e verifica por SHA-256 uma revisão fixa do gerador e produz as duas animações. Requer Node.js 20 ou superior.

## Publicar

Faça commit e push dos arquivos para a branch `main`. O workflow **Update Pac-Man** roda no primeiro push que incluir sua configuração e depois diariamente às 06:23 UTC (03:23 em Brasília). Também pode ser executado em **Actions → Update Pac-Man → Run workflow**.

O workflow usa apenas o `GITHUB_TOKEN` automático, sem token pessoal e sem WakaTime. Ele atualiza os dois SVGs na própria branch, então o README também funciona antes da primeira execução. Caso uma regra de proteção impeça commits do bot, consulte a falha em Actions; os SVGs existentes continuarão visíveis.

## Referências e créditos

- Inspiração visual: [Lealwbs/Lealwbs](https://github.com/Lealwbs/Lealwbs). Layout e cabeçalho deste perfil foram criados para Gustavo Ribeiro.
- Ícones: [LelouchFR/skill-icons](https://github.com/LelouchFR/skill-icons), distribuídos conforme a licença em `assets/icons/LICENSE`. As marcas pertencem aos respectivos titulares.
- Pac-Man: [abozanona/pacman-contribution-graph](https://github.com/abozanona/pacman-contribution-graph), revisão `70945878b1118303b37b88060fc7145e1a57d7b1`. O script usa diretamente a biblioteca de renderização, sem o envio de analytics ou pontuações do wrapper da action.
