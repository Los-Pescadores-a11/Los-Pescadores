# Los Pescadores FC — site

Site estático responsivo, feito com HTML, CSS e JavaScript. Não precisa de servidor nem banco de dados.

## Visualizar no computador
1. Extraia o ZIP.
2. Abra `index.html` no navegador.

## Colocar o escudo atual
1. Salve a imagem do escudo atual em PNG.
2. Coloque-a na pasta `assets`.
3. Renomeie o arquivo para `escudo.png`.
4. O site já procura esse nome automaticamente.

Se ainda não tiver o arquivo, o site mostra as iniciais LP como alternativa.

## Atualizar os dados
Abra `data.js` em um editor de texto (por exemplo, Bloco de Notas ou VS Code).
- `foundedYear`: ano de fundação.
- `history`: história do time.
- `players`: jogadores, número e posição.
- `matches`: partidas e resultados.
- `trophies`: títulos/conquistas.

### Exemplo de jogador
`{ name: "João Silva", number: 10, position: "Atacante" }`

Posições aceitas para o filtro: `Goleiro`, `Defensor`, `Meio-campista`, `Atacante`.

### Exemplo de partida finalizada
`{ date: "2026-11-20", opponent: "União FC", homeScore: 3, awayScore: 1, venue: "Campo Municipal", status: "played", scorers: [{ name: "João Silva", goals: 2 }, { name: "Pedro", goals: 1 }] }`

### Exemplo de próximo jogo
`{ date: "2026-12-10", opponent: "Rivais FC", venue: "Campo Municipal", status: "upcoming" }`

Os gols usados na artilharia são os cadastrados em `scorers` nas partidas finalizadas. Confira os nomes para que correspondam aos nomes dos jogadores do elenco.

## Publicar gratuitamente com GitHub Pages
1. Crie uma conta em https://github.com/
2. Clique em **New repository**.
3. Nomeie o repositório `los-pescadores` e marque **Public**.
4. Clique em **Create repository**.
5. Envie os arquivos desta pasta para o repositório: **Add file → Upload files**. Envie `index.html`, `style.css`, `data.js`, `script.js`, `README.md` e a pasta `assets` (com o escudo, se já tiver).
6. Clique em **Commit changes**.
7. Abra **Settings → Pages**.
8. Em **Build and deployment**, escolha **Deploy from a branch**.
9. Em **Branch**, selecione `main` e `/ (root)`, depois **Save**.
10. Aguarde a publicação. O endereço ficará parecido com `https://SEU-USUARIO.github.io/los-pescadores/`.

O endereço exato depende do nome da sua conta do GitHub. O GitHub Pages oferece hospedagem gratuita para sites estáticos em repositórios públicos. Não precisa cadastrar cartão.
