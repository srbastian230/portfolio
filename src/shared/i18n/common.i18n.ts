// Textos compartidos entre secciones. `es` es la fuente; `en` debe tener la misma forma (si falta una clave, el build falla).
// No usar  @  |  {  }  dentro de los textos: vue-i18n los interpreta.
export const es = {
  location: 'Lima, Perú · Remoto',
  downloadCv: 'Descargar CV',
  contactMe: 'Contáctame',
}

export const en: typeof es = {
  location: 'Lima, Peru · Remote',
  downloadCv: 'Download CV',
  contactMe: 'Contact me',
}
