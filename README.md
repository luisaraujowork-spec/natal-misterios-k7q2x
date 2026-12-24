# Mistérios de Natal da Família

Jogo web (HTML/JS puro, sem backend) para jogar em equipas no telemóvel (iOS/Android), à mesa.

- `index.html`: a app (equipas, casos, suspeitos, dossier, acusação, cronómetro, cadeados)
- `efeitos.js`: sons sintetizados (WebAudio) e cenas animadas em emoji (Claudio e as TVs, Tio Pedro, Fantasma...)
- `cases.js`, `cases2.js`, `cases3.js`, `cases4.js`: **os 10 casos** (texto, pistas, cadeados, perguntas). Para um caso novo, copiar a estrutura de um existente.
- `qr.html`: gera o material para imprimir (QR de entrada, folha por equipa, diplomas, chave do organizador). Aceita parâmetros no endereço (`?base=&caso=c1&v=cartoes|diplomas|folha|jogo&n_dupla=4...`).
- `qrcode.js`: biblioteca qrcode-generator (MIT, Kazuhiko Arase)
- `FAMILIA.md`: fichas das personagens (fonte para escrever casos)
- `para-imprimir/`: PDFs prontos (não vão para o GitHub)

## Como funciona
- Modos de equipa: Solo, Dupla, Trio, Grupo (4+), com número (ex.: Dupla 3).
- Uma folha A4 por caso com os QR de todas as pistas (partilhada pelas equipas à mesa; imprime mais cópias se quiseres). Preto e branco.
- Só a pista 1 abre logo. As outras pedem um **código**, que se descobre nas pistas já abertas (🔐 Cadeado). Código errado +1 min, acusação errada +3 min, dica +5 min. Ganha o menor tempo.
- O jogo confere códigos e respostas sozinho: não é precisa chave nem árbitro que saiba as soluções (a chave em qr.html é opcional).
- Progresso guardado no `localStorage` de cada telemóvel (sem servidor). Há botão "Recomeçar este caso".
- Rotação: no `qr.html`, modo "ROTAÇÃO" dá a cada equipa um caso diferente por rodada.

## Casos
- c1 O Fantasma da Videochamada (culpado: Paulinho)
- c2 O Crime do Bolo da Mariana (culpado: Zé Pedro)
- c3 O Cheiro Misterioso (culpado: Tiago)
- c4 O Último Frango da Póvoa (culpada: Catarina)
- c5 O Amigo Secreto Sabotado (culpado: Leo)
- c6 O Pai Natal Desaparecido (culpado: Pedro)
- c7 A Taça de Padel Roubada (culpado: Tano)
- c8 Onde Está o Fantasma? (culpado: João)
- c9 O Menino Jesus Desaparecido (culpado: Quim)
- c10 O Bolo-Rei Sem Fava (culpada: Isabel) ⭐ difícil

Site: https://luisaraujowork-spec.github.io/natal-misterios-k7q2x/
