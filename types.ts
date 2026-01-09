
export enum MenuCategory {
  ANTIPASTI = 'Antipasti',
  PRIMI = 'Primi Piatti',
  SECONDI_DOLCI = 'Secondi e Dolci',
  CANTINA = 'Cantina Dillà'
}

export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price: number;
  glassPrice?: number; // Used for wine by the glass
  category: MenuCategory;
  image?: string;
}
