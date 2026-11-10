import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// O tailwind-merge precisa conhecer a escala de texto própria, senão trata text-body-m como cor.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        {
          text: [
            'hero',
            'h1',
            'h2',
            'h3',
            'h4',
            'cover',
            'price-l',
            'price-s',
            'body-l',
            'body-m',
            'body-s',
            'label',
            'label-strong',
            'button',
            'button-m',
            'logo',
            'nav-big',
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
