import { Routes } from '@angular/router';
import { ConferenceList } from './features/conference/conference-list/conference-list';
import { Home } from './core/home/home';
import { NotFound } from './core/not-found/not-found';

export const routes: Routes = [
    {path: '', redirectTo: 'home', pathMatch: 'full'},
    {path: 'home',component:Home},
    //{path: 'conferences',component:ConferenceList},
    {loadComponent: () => import('./features/conference/conference-list/conference-list').then(m => m.ConferenceList), path: 'conferences'},
    {loadComponent: () => import('./core/not-found/not-found').then(m => m.NotFound), path: '**'},
];
