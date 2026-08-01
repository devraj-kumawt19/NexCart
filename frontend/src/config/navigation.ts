export interface NavLinkConfig {
  path: string;
  label: string;
}

export const navLinks: NavLinkConfig[] = [
  { path: '/', label: 'HOME' },
  { path: '/collection', label: 'COLLECTION' },
  { path: '/about', label: 'ABOUT' },
  { path: '/contact', label: 'CONTACT' },
];
