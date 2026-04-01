import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		loadComponent: () => import('./features/landing/landing-page.component').then((m) => m.LandingPageComponent)
	},
	{
		path: 'login',
		loadComponent: () => import('./features/auth/login-page.component').then((m) => m.LoginPageComponent)
	},
	{
		path: 'signup',
		loadComponent: () => import('./features/auth/signup-page.component').then((m) => m.SignupPageComponent)
	},
	{
		path: 'workspace',
		loadComponent: () => import('./features/workspace/workspace-page.component').then((m) => m.WorkspacePageComponent)
	},
	{
		path: '**',
		redirectTo: ''
	}
];
