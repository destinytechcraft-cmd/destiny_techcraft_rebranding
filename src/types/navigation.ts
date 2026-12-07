export type PageRoute = 'home' | 'about' | 'services' | 'process' | 'contact';

export interface RouteMeta {
  route: PageRoute;
  path: string;
  label: string;
  title: string;
}

export const ROUTES: RouteMeta[] = [
  {
    route: 'home',
    path: '/',
    label: 'Home',
    title: 'Destiny TechCraft — Creative & Tech Studio',
  },
  {
    route: 'about',
    path: '/about',
    label: 'About',
    title: 'About — Destiny TechCraft',
  },
  {
    route: 'services',
    path: '/services',
    label: 'Services',
    title: 'Services — Destiny TechCraft',
  },
  {
    route: 'process',
    path: '/process',
    label: 'Process',
    title: 'Process — Destiny TechCraft',
  },
  {
    route: 'contact',
    path: '/contact',
    label: 'Contact',
    title: 'Contact — Destiny TechCraft',
  },
];

export function resolveRouteFromPath(pathname: string): PageRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const match = ROUTES.find((item) => item.path === normalized);
  return match ? match.route : 'home';
}
