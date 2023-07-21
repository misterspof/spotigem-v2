// Generic function to generate CSS styles for a property object
export const generateCSS = (property: any, cssMapping: Record<string, string>): string => {
    let css = '';
    const styleProperty = typeof property === 'function'? property() : property 
    // Iterate through the properties of the object
    for (const key in styleProperty) {
      if (Object.prototype.hasOwnProperty.call(styleProperty, key)) {
        // Skip the 'printStyle' method, if it exists
        if (key === 'printStyle' && typeof styleProperty[key] === 'function') {
          continue;
        }
  
        // Find the corresponding CSS property name
        const cssProperty = cssMapping[key];
  
        if (cssProperty) {
          // Generate CSS style
          css += `${cssProperty}: ${styleProperty[key]};`;
        }
      }
    }
  
    return css;
  }