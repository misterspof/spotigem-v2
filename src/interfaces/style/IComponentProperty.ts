// import types
import { type IFlexProperty, FlexCssMap } from '@/interfaces/style/IFlexProperty'
import { type ISizingProperty, SizingCssMap } from '@/interfaces/style/ISizingProperty'
import { type IBorderProperty, BorderCssMap } from '@/interfaces/style/IBorderProperty'
import { type ITextProperty, TextCssMap } from '@/interfaces/style/ITextProperty'
import { type IScrollProperty, ScrollCssMap } from './IScrollProperty'
import { type IBackgroundProperty, BackgroundCssMap } from './IBackgroundProperty'
import { type ILinkProperty, LinkCssMap } from './ILinkProperty'
import { type IPositionProperty, PositionCssMap } from './IPositionProperty'

// import utility
import { generateCSS } from '@/utils/CssUtility'

export interface IComponentProperty {
  flex?: IFlexProperty
  sizing?: ISizingProperty
  border?: IBorderProperty
  text?: ITextProperty
  scroll?: IScrollProperty
  background?: IBackgroundProperty
  link?: ILinkProperty
  position?: IPositionProperty
}

export const printStyle = function (this: IComponentProperty): string {
  let css = '';

  // Generate CSS for flex property
  if (this.flex) {
    css += generateCSS(this.flex, FlexCssMap);
  }

  // Generate CSS for sizing property
  if (this.sizing) {
    css += generateCSS(this.sizing, SizingCssMap);
  }

  // Generate CSS for border property
  if (this.border) {
    css += generateCSS(this.border, BorderCssMap);
  }

  // Generate CSS for text property
  if (this.text) {
    css += generateCSS(this.text, TextCssMap);
  }

  // Generate CSS for scroll property
  if (this.scroll) {
    css += generateCSS(this.scroll, ScrollCssMap);
  }

  // Generate CSS for background property
  if (this.background) {
    css += generateCSS(this.background, BackgroundCssMap);
  }

  // Generate CSS for link property
  if (this.link) {
    css += generateCSS(this.link, LinkCssMap);
  }

  // Generate CSS for position property
  if (this.position) {
    css += generateCSS(this.position, PositionCssMap);
  }
  
  return css;
};