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
