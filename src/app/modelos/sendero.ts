export type Dificultad = 'facil' | 'media' | 'dificil';

export interface Sendero {
  readonly id: string;
  readonly nombre: string;
  readonly region: string;
  readonly dificultad: Dificultad;
  readonly distanciaKm: number;
  readonly descripcion: string;
}
