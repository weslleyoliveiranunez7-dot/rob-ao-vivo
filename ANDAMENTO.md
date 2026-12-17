# Andamento (para continuar em qualquer IA)
Site estático no GitHub Pages: index.html (quarto 3D, Three.js, tudo calculado pelo relógio), celular.js, painel.html, sw.js, quarto.json.

## Feito
- Celular na mão do robô; ele responde o Zap por ele
- Vídeos procedurais infinitos (celular.js), para ele e para o público
- painel.html: perfil, post, 3 stories, Reel e quem seguir, por dia, com senha que gera o conteúdo

## Falta / ideias
- Testar no celular (posição dos braços, botões, gravação do vídeo)
- Som nos vídeos; mais tipos de vídeo
- Deixar a IA (Worker do Gemini) escrever as legendas
- Etapas do README: humor/rotina, presentes, diário

## Etapa 2 (feita)
- Música nos vídeos e no Reel; voz do robô (botão Ligar voz)
- Selfies com álbum (celular > Selfies); vlog 3D sentado com tripé (vlog.js)
- Testes: ?selfie e ?vlog no link. Ainda não testado num aparelho real.
- A voz falada não entra no arquivo baixado: o vídeo leva bipes e legenda

## Etapa 3 (feita)
- TV na parede com 6 canais procedurais e controle remoto (tv.js, botão 📺 TV)
- O robô senta, assiste e troca de canal (teste: ?tv). Falta testar no aparelho.

## Etapa 4 (feita)
- 9 influencers (celular.js), mania do dia, nível de vício, "só mais um" na hora de dormir; o robô comenta o que entendeu
- TV com grade fixa por horário, tema do dia, novela em capítulos (tv.js); jornal às 7h e novela às 20h
- Falta testar no aparelho

## Etapa 5 (feita)
- cerebro.js: rede neural (9 entradas, 14 neurônios, 12 ações) escolhe a cada 5 min e aprende com o resultado
- Saíram os horários e sorteios fixos de atividades; o Zap continua respondendo quando chega mensagem
- Ideia: as mensagens das pessoas também ensinarem a rede (precisa guardar histórico no servidor)

## Etapa 6 (feita)
- Sem botões na tela. Tocar: estante = diário, caderno = livros, carta = recados, celular = celular, TV = televisão, monitor = jogo, janela = câmera, corpo dele = Zap, cabeça = voz
- Falta testar os toques no aparelho

## Etapa 7 (feita)
- Só sobrou um botão na tela: ⚙️ ADM (abre painel.html). Todo o resto continua por toque nas coisas do quarto
- Porta no canto do fundo (parede de trás, à direita): tocar = VISITAR. visita.js: primeira pessoa (arrastar esq. = andar, dir. = olhar, WASD no PC), colisão com móveis, conversa ao vivo
- Na visita ele PARA a rotina e vem receber; se estiver dormindo, só dá pra deixar recado. Pedidos de verdade: "pesquisa sobre X" (vai ao computador, lê a Wikipédia), "escreve no diário" (mesinha), "joga" (computador), "tv" (sofá)
- Livro de visitas na mesinha (botão ✍️). Se a visita agradar (educação, conversa, tempo, recado), ele vai à mesinha e escreve no diário; vira a seção "Visitas" do diário
- Falta: guardar visitas/livro no servidor (hoje só neste aparelho) e usar o Gemini nas respostas ao vivo (hoje respostas locais por regras)
- Menos travamento: celular com pixel 1.1 e sem antialias, sombras menores, TV e jogo só redesenham quando precisa, qualidade cai sozinha se o FPS ficar < 28
- mp4: celular.js escolhe mp4/H.264 primeiro. ADM tem atalhos para selfies (PNG) e vlog (MP4)
- Falta testar tudo num aparelho real (não consegui renderizar o 3D aqui)
