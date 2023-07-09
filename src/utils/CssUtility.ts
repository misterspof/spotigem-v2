// Generic function to generate CSS styles for a property object
export const generateCSS = (property: any, cssMapping: Record<string, string>): string => { 
    let css = '';
  
    // Iterate through the properties of the object
    for (const key in property) {
      if (Object.prototype.hasOwnProperty.call(property, key)) {
        // Skip the 'printStyle' method, if it exists
        if (key === 'printStyle' && typeof property[key] === 'function') {
          continue;
        }
  
        // Find the corresponding CSS property name
        const cssProperty = cssMapping[key];
  
        if (cssProperty) {
          // Generate CSS style
          css += `${cssProperty}: ${property[key]};`;
        }
      }
    }
  
    return css;
  }