import { Routes } from '@angular/router';
import { Home } from './home/home';
import { CompA } from './components/comp-a/comp-a';
import { CompB } from './components/comp-b/comp-b';
import { CompC } from './components/comp-c/comp-c';
import { Comp404 } from './components/comp404/comp404';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'components/comp-a',
    component: CompA,
  },
  {
    path: 'components/comp-b',
    component: CompB,
  },
  {
    path: 'components/comp-c',
    component: CompC,
  },
  {
    path: '**',
    component: Comp404,
  },
];
