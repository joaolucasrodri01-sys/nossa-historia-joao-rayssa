# Nossa História — João & Rayssa

Versão estática em HTML, CSS e JavaScript. O pacote reúne as fotografias dos dois arquivos ZIP enviados: 26 do primeiro e 27 do segundo (53 fotografias no total). O vídeo de 1min09s que registra o pedido de namoro foi incluído em `dist/assets/video/pedido-de-namoro.mp4`, com capa própria. O segundo vídeo do ZIP mostra outro momento em grupo e não foi incluído como se fosse o pedido.

## Abrir localmente
1. Extraia o ZIP.
2. Abra `dist/index.html` no navegador. Para melhor compatibilidade, também pode iniciar um servidor local dentro de `dist` com `python -m http.server 8000` e abrir `http://localhost:8000`.

## Personalização
Edite `dist/js/config.js`:
- `couple`: nomes do casal.
- `startDate`: data/hora inicial do contador (ISO 8601; atualmente 13/02/2024 às 00:00 em UTC-03).
- `photos`: lista das 59 imagens e legendas.
- `events`: títulos, datas, descrições e índice de foto dos capítulos.
- `letters`: títulos e textos das cartas.

As imagens otimizadas estão em `dist/assets/photos/`. Para adicionar uma imagem, coloque o arquivo nessa pasta e inclua um objeto `{ src: 'assets/photos/nome.webp', caption: 'Legenda' }` em `photos`.

## Música
O controle flutuante “Uma trilha para nós” foi removido completamente, conforme solicitado. Não existe reprodução automática nem botão de música nesta versão.

## Publicar na Vercel
1. Envie a pasta do projeto para um repositório Git.
2. Importe o repositório em https://vercel.com/new.
3. Selecione **Other** como framework.
4. Defina `dist` como **Output Directory**.
5. Deixe Build Command e Install Command vazios; não são necessárias dependências nem variáveis de ambiente.
6. Clique em Deploy.

O contador é calculado no navegador a cada segundo. As fotografias abrem em lightbox, com navegação por setas e teclado. A página é responsiva e inclui indicador de progresso de leitura.


## Atualização de fotografias

A galeria contém 59 fotografias. As seis imagens mais recentes foram adicionadas em `dist/assets/photos/novas-01.webp` a `novas-06.webp`; `novas-01.webp` (a foto do casal na cerimônia) aparece primeiro. A linha do tempo agora é somente fotográfica, sem categorias, datas ou descrições genéricas. Para adicionar outras imagens, copie-as para `dist/assets/photos/` e inclua um objeto `{ src: 'assets/photos/nome.webp', caption: 'Fotografia XX' }` no array `photos` de `dist/js/config.js`.


### Revisão de fotografias (14/12/2026)

A foto enviada por último foi adicionada como primeira imagem da galeria e da capa. Foram removidas as imagens identificadas como incorretas: foto de tela bloqueada, duas páginas de caderno, selfie fazendo sinal de positivo e foto de grupo com quatro pessoas. O vídeo do pedido de namoro foi mantido.
