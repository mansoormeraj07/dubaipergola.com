export interface IllustrationProps {
  roof: 'louvres' | 'slats' | 'solid' | 'glass';
  sides?: 'open' | 'glass' | 'half';
  scene?: 'garden' | 'terrace' | 'villa' | 'rooftop' | 'pool' | 'restaurant' | 'carport';
  lights?: boolean;
  motor?: boolean;
}
