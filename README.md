# Mistérios de Natal da Família

Jogo web (HTML/JS puro, sem backend) para jogar em equipas no telemóvel (iOS/Android).

- `index.html`: a app (equipas, casos, suspeitos, dossier, acusação, cronómetro)
- `cases.js`, `cases2.js`, `cases3.js`: **os casos** (texto, pistas, perguntas, respostas em base64). Para um caso novo, copiar a estrutura de um existente.
- `qr.html`: gera os cartões com QR e a folha do organizador (onde esconder cada pista, por equipa). Abrir a partir do site publicado para o endereço vir certo.
- `qrcode.js`: biblioteca qrcode-generator (MIT, Kazuhiko Arase)
- `FAMILIA.md`: fichas das personagens (fonte para escrever casos)

## Como jogar
1. Publicar a pasta (GitHub Pages, Netlify, etc.) e abrir `qr.html` no site publicado.
2. Imprimir os cartões, recortar, esconder cada um segundo a folha do organizador (uma cor por equipa, locais diferentes).
3. Cada equipa abre o link do jogo, escolhe a cor e começa o caso. As pistas lêem-se com a câmara do telemóvel.
4. Vence a equipa com o menor tempo total (acusação errada +3 min, dica +5 min, desistir +30 min). O árbitro confere no ecrã final.

Progresso guardado no `localStorage` de cada telemóvel (não há servidor).

## Casos
- c1 O Fantasma da Videochamada (culpado: Paulinho)
- c2 O Crime do Bolo da Mariana (culpado: Zé Pedro)
- c3 O Cheiro Misterioso (culpado: Tiago)
- c4 O Último Frango da Póvoa (culpada: Catarina)
- c5 O Amigo Secreto Sabotado (culpado: Leo)
- c6 O Pai Natal Desaparecido (culpado: Pedro)
- c7 A Taça de Padel Roubada (culpado: Tano)
- c8 Onde Está o Fantasma? (culpado: João)
