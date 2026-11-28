import { Sendero } from '../modelos/sendero';

export const SENDEROS: readonly Sendero[] = [
  {
    id: 'cascada-escondida',
    nombre: 'Cascada Escondida',
    region: 'Norte',
    dificultad: 'facil',
    distanciaKm: 2.4,
    descripcion: 'Un paseo corto hasta una cascada entre hayas.',
  },
  {
    id: 'laguna-condor',
    nombre: 'Laguna del Cóndor',
    region: 'Centro',
    dificultad: 'media',
    distanciaKm: 8.1,
    descripcion: 'Subida a una laguna de altura con vista al valle.',
  },
  {
    id: 'canon-viento',
    nombre: 'Cañón del Viento',
    region: 'Sur',
    dificultad: 'media',
    distanciaKm: 5.6,
    descripcion: 'Ruta entre paredes de roca con mucha sombra.',
  },
  {
    id: 'pico-altavista',
    nombre: 'Pico Altavista',
    region: 'Norte',
    dificultad: 'dificil',
    distanciaKm: 12.3,
    descripcion: 'La cumbre más alta del club, para caminantes expertos.',
  },
  {
    id: 'valle-fern',
    nombre: 'Valle del Helecho',
    region: 'Centro',
    dificultad: 'facil',
    distanciaKm: 3.2,
    descripcion: 'Un valle verde ideal para la primera salida.',
  },
];
