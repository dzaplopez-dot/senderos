import { Routes } from '@angular/router';
import { betaGuard } from './guards/beta.guard';
import { favoritosGuard } from './guards/favoritos.guard';
import { guiaGuard } from './guards/guia.guard';
import { puedeSalirGuard } from './guards/puede-salir.guard';
import { sesionGuard } from './guards/sesion.guard';
import { refugioResolver } from './resolvers/refugio.resolver';
import { senderoResolver } from './resolvers/sendero.resolver';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./paginas/inicio/inicio').then((m) => m.Inicio),
    title: 'Senderos · Inicio',
  },
  {
    path: 'senderos',
    loadComponent: () =>
      import('./paginas/lista-senderos/lista-senderos').then((m) => m.ListaSenderos),
    title: 'Lista de senderos',
  },
  {
    path: 'senderos/:id',
    loadComponent: () =>
      import('./paginas/detalle-sendero/detalle-sendero').then((m) => m.DetalleSendero),
    resolve: { sendero: senderoResolver },
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./paginas/detalle-sendero/resumen/resumen').then((m) => m.Resumen),
        title: 'Resumen del sendero',
      },
      {
        path: 'opiniones',
        loadComponent: () =>
          import('./paginas/detalle-sendero/opiniones/opiniones').then((m) => m.Opiniones),
        title: 'Opiniones',
      },
      {
        path: 'planear',
        canDeactivate: [puedeSalirGuard],
        loadComponent: () =>
          import('./paginas/detalle-sendero/planear/planear').then((m) => m.Planear),
        title: 'Planear la salida',
      },
      {
        path: 'fotos',
        loadComponent: () =>
          import('./paginas/detalle-sendero/fotos/fotos').then((m) => m.Fotos),
        title: 'Fotos del sendero',
      },
    ],
  },
  {
    path: 'refugios',
    loadComponent: () => import('./paginas/refugios/refugios').then((m) => m.Refugios),
    title: 'Refugios',
  },
  {
    path: 'refugios/:id',
    loadComponent: () =>
      import('./paginas/refugios/refugio-detalle/refugio-detalle').then(
        (m) => m.RefugioDetalle,
      ),
    resolve: { refugio: refugioResolver },
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./paginas/refugios/refugio-detalle/servicios/servicios').then(
            (m) => m.ServiciosRefugio,
          ),
        title: 'Servicios del refugio',
      },
    ],
  },
  {
    path: 'favoritos',
    canActivate: [favoritosGuard],
    loadComponent: () => import('./paginas/favoritos/favoritos').then((m) => m.MisFavoritos),
    title: 'Mis favoritos',
  },
  {
    path: 'guia',
    loadComponent: () =>
      import('./paginas/guia-seguridad/guia-seguridad').then((m) => m.GuiaSeguridad),
    title: 'Guía de seguridad',
  },
  {
    path: 'ayuda',
    redirectTo: 'guia',
    pathMatch: 'full',
  },
  {
    path: 'sobre-club',
    loadComponent: () => import('./paginas/sobre-club/sobre-club').then((m) => m.SobreClub),
    title: 'Acerca del club',
  },
  {
    path: 'region/:region',
    loadComponent: () => import('./paginas/region/region').then((m) => m.Region),
    title: 'Senderos por región',
  },
  {
    path: 'login',
    loadComponent: () => import('./paginas/login/login').then((m) => m.Login),
    title: 'Acceso al club',
  },
  {
    path: 'admin',
    canActivate: [sesionGuard, guiaGuard],
    loadComponent: () => import('./paginas/admin/admin').then((m) => m.Admin),
    title: 'Panel de guías',
  },
  {
    path: 'mapa-3d',
    canMatch: [betaGuard],
    loadComponent: () => import('./paginas/mapa3d/mapa3d').then((m) => m.Mapa3d),
    title: 'Mapa 3D (beta)',
  },
  {
    path: 'contacto',
    canDeactivate: [puedeSalirGuard],
    loadComponent: () => import('./paginas/contacto/contacto').then((m) => m.Contacto),
    title: 'Contacto',
  },
  {
    path: '**',
    loadComponent: () =>
      import('./paginas/no-encontrado/no-encontrado').then((m) => m.NoEncontrado),
    title: 'Página no encontrada',
  },
];
