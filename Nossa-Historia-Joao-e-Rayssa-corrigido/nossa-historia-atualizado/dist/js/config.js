/* Personalize nomes, data, capítulos e cartas neste arquivo. */
window.ALBUM_CONFIG = {
  couple: { firstName: 'João', secondName: 'Rayssa' },
  startDate: '2024-02-13T00:00:00-03:00',
  photos: [
    { src: 'assets/photos/novas-07.webp', caption: 'Uma lembrança especial' },
    { src: 'assets/photos/novas-01.webp', caption: 'Fotografia 02' },
    ...Array.from({ length: 53 }, (_, i) => i + 1)
      .filter((n) => ![30, 31, 32, 33, 34].includes(n))
      .map((n, i) => ({
        src: `assets/photos/foto-${String(n).padStart(2, '0')}.webp`,
        caption: `Fotografia ${String(i + 3).padStart(2, '0')}`
      })),
    { src: 'assets/photos/novas-02.webp', caption: 'Fotografia 50' },
    { src: 'assets/photos/novas-03.webp', caption: 'Fotografia 51' },
    { src: 'assets/photos/novas-04.webp', caption: 'Fotografia 52' },
    { src: 'assets/photos/novas-05.webp', caption: 'Fotografia 53' },
    { src: 'assets/photos/novas-06.webp', caption: 'Fotografia 54' },
  ],
  events: [
    { photo: 0 },
    { photo: 1 },
    { photo: 2 },
    { photo: 3 },
    { photo: 4 },
    { photo: 5 },
  ],
  letters: [
    { title: 'Para lembrar de nós', body: 'Existem momentos que continuam vivos mesmo depois que o tempo passa. Algumas fotografias guardam mais do que imagens. Guardam sentimentos, lugares, conversas e versões nossas que talvez nunca voltem, mas que sempre terão feito parte da nossa história.' },
    { title: 'Sobre as pequenas coisas', body: 'Às vezes, são justamente as coisas mais simples que deixam as maiores saudades. Uma conversa sem motivo, uma risada inesperada, um passeio qualquer ou simplesmente estar perto. São essas pequenas coisas que fazem uma lembrança ser tão especial.' },
    { title: 'Com carinho', body: 'Não sei o que o futuro reserva, mas sei que algumas lembranças merecem ser cuidadas. Obrigado por cada momento que fez parte dessa história. Espero que, ao revisitar essas páginas, você encontre motivos para sorrir.' }
  ]
};
