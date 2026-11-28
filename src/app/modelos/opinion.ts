export type Estrellas = 1 | 2 | 3 | 4 | 5;

export interface Opinion {
  readonly id: string;
  readonly senderoId: string;
  readonly autor: string;
  readonly estrellas: Estrellas;
  readonly texto: string;
}
