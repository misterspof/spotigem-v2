// Generic function to generate CSS styles for a property object
export const generateCSS = (property: any, cssMapping: Record<string, string>): string => {
    let css = '';
    const styleProperty = typeof property === 'function'? property() : property 
    for (const key in styleProperty) {
      if (Object.prototype.hasOwnProperty.call(styleProperty, key)) {
        if (key === 'printStyle' && typeof styleProperty[key] === 'function') {
          continue;
        }
        const cssProperty = cssMapping[key];  
        if (cssProperty) {
          css += `${cssProperty}: ${styleProperty[key]};`;
        }
      }
    }
    return css;
  }