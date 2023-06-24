import type { IFlexProperty } from '@/interfaces/style/IFlexProperty'
import type { ISizingProperty } from '@/interfaces/style/ISizingProperty'
import type { IBorderProperty } from '@/interfaces/style/IBorderProperty'
import type { ITextProperty } from '@/interfaces/style/ITextProperty'
import type { IScrollProperty } from './IScrollProperty'
import type { IBackgroundProperty } from './IBackgroundProperty'
import type { ILinkProperties } from './ILinkProperty'

export interface IComponentProperty {
    flex?: IFlexProperty
    sizing?: ISizingProperty
    border?: IBorderProperty
    text?: ITextProperty
    scroll?: IScrollProperty
    background?: IBackgroundProperty
    link?: ILinkProperties

    printStyle(): string
}

export class ComponentProperty implements IComponentProperty {
    flex?: IFlexProperty;
    sizing?: ISizingProperty;
    border?: IBorderProperty;
    text?: ITextProperty;
    scroll?: IScrollProperty;
    background?: IBackgroundProperty;
    link?: ILinkProperties;
  
    constructor(
      flex?: IFlexProperty,
      sizing?: ISizingProperty,
      border?: IBorderProperty,
      text?: ITextProperty,
      scroll?: IScrollProperty,
      background?: IBackgroundProperty,
      link?: ILinkProperties
    ) {
      this.flex = flex;
      this.sizing = sizing;
      this.border = border;
      this.text = text;
      this.scroll = scroll;
      this.background = background;
      this.link = link;
    }
  
    printStyle(): string {
      let style = '';
  
      if (this.flex) {
        style += this.flex.printStyle();
      }
  
      if (this.sizing) {
        style += this.sizing.printStyle();
      }
  
      if (this.border) {
        style += this.border.printStyle();
      }
  
      if (this.text) {
        style += this.text.printStyle();
      }
  
      if (this.scroll) {
        style += this.scroll.printStyle();
      }
  
      if (this.background) {
        style += this.background.printStyle();
      }
  
      if (this.link) {
        style += this.link.printStyle();
      }
  
      return style;
    }
  }