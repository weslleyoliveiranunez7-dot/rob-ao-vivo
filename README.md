# Robô ao vivo 🤖

Um robô que vive num quarto 3D. O que ele faz é calculado pelo relógio (horário de Brasília),
então quem abrir o site no mesmo instante vê a mesma cena. Não precisa de servidor.

## Etapas
- [x] 1. Quarto vazio, robô andando, olhando, sentando, acenando; ele decide quando dormir, acordar e cochilar
- [ ] 2. Mais vida: humor, rotina por horário, balões de pensamento
- [x] 3. Primeiros objetos: cama, mesa e computador, com o robô usando cada um (jogo de tiro que ele vai aprendendo)
- [ ] 4. Presentes escolhidos na caixinha de perguntas do Instagram
- [ ] 5. Diário do robô: o que ele fez hoje

## Colocar no ar (grátis)
1. Crie um repositório público no GitHub, por exemplo `robo-ao-vivo`.
2. Envie o `index.html` e este `README.md` (Add file > Upload files).
3. Settings > Pages > Source: "Deploy from a branch" > `main` / `(root)` > Save.
4. Em alguns minutos o site abre em `https://SEU-USUARIO.github.io/robo-ao-vivo/`

## Ligar o Zap do Robô (grátis)
Sem isso, o Zap funciona em modo de teste: só você vê, e não usa o Gemini.

1. Pegue uma chave em https://aistudio.google.com/apikey
2. Em https://dash.cloudflare.com crie um banco **D1** (nome `zap`).
3. Crie um Worker, cole o conteúdo de `servidor-gemini.js` e publique.
4. No Worker: em Bindings, ligue o banco D1 com o nome `DB`. Em Variables and Secrets, crie `GEMINI_KEY` (Secret) e `SITE` (`https://SEU-USUARIO.github.io`, sem barra no final).
5. No `index.html`, cole o endereço do Worker em `const API = ''`.

Nunca coloque a chave do Gemini no GitHub.

Para apagar uma mensagem: abra o D1 `zap` > Console e rode `DELETE FROM msgs WHERE nome = 'apelido';`

## Testes rápidos
- `?pc` no final do link: ele joga sem parar
- `?cama` no final do link: deita e levanta em repetição

## Celular do robô
- `?cel` no final do link: ele fica no celular
- Vídeos infinitos e influencers: botão 📱 Celular
- TV com grade diária: botão 📺 TV (teste: ?tv)
- Painel do Instagram: `painel.html` (o robô não posta nem segue sozinho; você baixa e publica)

## Ligar a visita com Gemini e livro compartilhado (grátis)
1. No Cloudflare crie um Worker novo, cole `servidor-visita.js` e publique.
2. Bindings: ligue o banco D1 (pode ser o `zap`) com o nome `DB`. Variables and Secrets: `GEMINI_KEY` (Secret) e `SITE` (`https://SEU-USUARIO.github.io`).
3. No `visita.js`, cole o endereço do Worker em `const VAPI = ''`.
Sem isso a visita funciona com respostas locais e o livro fica só no aparelho.
