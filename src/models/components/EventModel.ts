export const EventButton = {
  HOVER_ON: 'hoverOnButton',
  HOVER_OFF: 'hoverOffButton',
  CLICK: 'clickButton',
} as const;

export type EventButton = typeof EventButton[keyof typeof EventButton]

export const EventItem = {
  HOVER_ON: 'hoverOnItem',
  HOVER_OFF: 'hoverOffItem',
  CLICK: 'clickItem',
} as const;

export type EventItem = typeof EventItem[keyof typeof EventItem];


export const EventMenu = {
  SELECTED_ITEM: 'selectedItem'
}

export type EventMenu = typeof EventMenu[keyof typeof EventMenu];
