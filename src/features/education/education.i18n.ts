// Textos de la sección Formación. `es` es la fuente; `en` debe tener la misma forma (si falta una clave, el build falla).
// No usar  @  |  {  }  dentro de los textos: vue-i18n los interpreta.
export const es = {
  title: 'Formación',
  subtitle: 'Base académica en ingeniería y sistemas',
  master: {
    degree: 'Maestría en Ingeniería de Sistemas, mención en TI',
    school: 'Universidad César Vallejo (UCV), Perú',
  },
  engineering: {
    degree: 'Ingeniería Informática, título profesional por tesis',
    school: 'Pontificia Universidad Católica del Perú (PUCP)',
    thesis: 'Tesis: Voto electrónico con Blockchain en Ethereum',
  },
  viewDiploma: 'Ver diploma',
  teachingTitle: 'Docencia',
  teaching: [
    'Enseñé Matemáticas y Música a nivel primaria (4 meses).',
    'Dicté talleres de programación y electrónica con Arduino para estudiantes de secundaria.',
  ],
  languagesTitle: 'Idiomas',
  languages: [
    { name: 'Español', level: 'Nativo' },
    { name: 'Inglés', level: 'Avanzado' },
  ],
}

export const en: typeof es = {
  title: 'Education',
  subtitle: 'Academic background in engineering and systems',
  master: {
    degree: "Master's Degree in Systems Engineering, IT concentration",
    school: 'Universidad César Vallejo (UCV), Peru',
  },
  engineering: {
    degree: 'Computer Engineering, professional degree by thesis',
    school: 'Pontificia Universidad Católica del Perú (PUCP)',
    thesis: 'Thesis: E-voting with Blockchain in Ethereum',
  },
  viewDiploma: 'View diploma',
  teachingTitle: 'Teaching',
  teaching: [
    'Taught Mathematics and Music at primary school level (4 months).',
    'Led programming and Arduino electronics workshops for high school students.',
  ],
  languagesTitle: 'Languages',
  languages: [
    { name: 'Spanish', level: 'Native' },
    { name: 'English', level: 'Advanced' },
  ],
}
