export type ArchiveCity = 'Concepción' | 'Santiago' | 'Otra';

export interface ArchiveItem {
  id: string;
  year: number;
  city: ArchiveCity;
  editionTitle: string;
  title: string;
  category: 'afiche' | 'expositores' | 'musica' | 'registro';
  altText: string;
  credits?: string;
  cloudinaryPublicId?: string;
}

export interface ArchiveFilter {
  city?: ArchiveCity | 'all';
  year?: number | 'all';
  category?: ArchiveItem['category'] | 'all';
}

export function filterArchiveItems(items: ArchiveItem[], filter: ArchiveFilter): ArchiveItem[] {
  return items.filter((item) => {
    if (filter.city && filter.city !== 'all' && item.city !== filter.city) {
      return false;
    }
    if (filter.year && filter.year !== 'all' && item.year !== filter.year) {
      return false;
    }
    if (filter.category && filter.category !== 'all' && item.category !== filter.category) {
      return false;
    }
    return true;
  });
}

export function getAvailableYears(items: ArchiveItem[]): number[] {
  return Array.from(new Set(items.map((item) => item.year))).sort((a, b) => b - a);
}
