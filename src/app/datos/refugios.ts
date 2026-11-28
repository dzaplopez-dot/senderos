import { Refugio } from '../modelos/refugio';

export const REFUGIOS: readonly Refugio[] = [
  {
    id: 'refugio-laguna',
    nombre: 'Refugio La Laguna',
    capacidad: 12,
    senderoId: 'laguna-condor',
    tieneAgua: true,
    servicios: ['camas', 'cocina'],
  },
  {
    id: 'refugio-canon',
    nombre: 'Refugio del Cañón',
    capacidad: 8,
    senderoId: 'canon-viento',
    tieneAgua: false,
    servicios: ['camas'],
  },
];
