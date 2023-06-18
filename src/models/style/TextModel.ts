export const FontFamily = {
    SPOTIGEM: `
      'spotigem-v2-font',
      system-ui,
      -apple-system,
      BlinkMacSystemFont,
      'Segoe UI',
      Roboto,
      Oxygen,
      Ubuntu,
      Cantarell,
      'Open Sans',
      'Helvetica Neue',
      sans-serif;
      -webkit-font-smoothing: antialiased;
    `,
  } as const;
  
  export type FontFamily = typeof FontFamily[keyof typeof FontFamily];
  
  export const FontSize = {
    XS: '0.75rem',
    SM: '0.875rem',
    MD: '1rem',
    LG: '1.125rem',
    XL: '1.25rem',
  } as const;
  
  export type FontSize = typeof FontSize[keyof typeof FontSize];
  
  export const FontWeight = {
    NORMAL: 'normal',
    BOLD: 'bold',
    LIGHT: 'light',
    MEDIUM: 'medium',
  } as const;
  
  export type FontWeight = typeof FontWeight[keyof typeof FontWeight];
  
  export const LineHeight = {
    NORMAL: 'normal',
    XS: '1.0',
    SM: '1.2',
    MD: '1.5',
    LG: '1.8',
    XL: '2.0',
  } as const;
  
  export type LineHeight = typeof LineHeight[keyof typeof LineHeight];
  
  export const LetterSpacing = {
    NORMAL: 'normal',
    XS: '0.5px',
    SM: '1px',
    MD: '2px',
    LG: '3px',
    XL: '4px',
  } as const;
  
  export type LetterSpacing = typeof LetterSpacing[keyof typeof LetterSpacing];
  
  export const TextDecoration = {
    NONE: 'none',
    UNDERLINE: 'underline',
    OVERLINE: 'overline',
    LINE_THROUGH: 'line-through',
    ITALIC: 'italic',
  } as const;
  
  export type TextDecoration = typeof TextDecoration[keyof typeof TextDecoration];
  
  export const TextTransform = {
    UPPERCASE: 'uppercase',
    LOWERCASE: 'lowercase',
  } as const;
  
  export type TextTransform = typeof TextTransform[keyof typeof TextTransform];
  
  export const TextAlign = {
    LEFT: 'left',
    CENTER: 'center',
    RIGHT: 'right',
  } as const;
  
  export type TextAlign = typeof TextAlign[keyof typeof TextAlign];
  