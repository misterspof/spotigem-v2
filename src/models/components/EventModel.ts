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

export const EventInput = {
  INPUT: 'textInput',
  BLUR: 'blurInput',
  FOCUS: 'focusInput',
} as const;

export type EventInput = typeof EventInput[keyof typeof EventInput];

export const EventIcon = {
  HOVER_ON: 'hoverOnIcon',
  HOVER_ON_LEAD_ICON: 'hoverOnLeadIcon',
  HOVER_ON_TAIL_ICON: 'hoverOnTailIcon',
  HOVER_OFF: 'hoverOffIcon',
  HOVER_OFF_LEAD_ICON: 'hoverOffLeadIcon',
  HOVER_OFF_TAIL_ICON: 'hoverOffLeadIcon',
  CLICK: 'clickIcon',
  CLICK_LEAD_ICON: 'clickLeadIcon',
  CLICK_TAIL_ICON: 'clickTailIcon'

} as const;

export type EventIcon = typeof EventIcon[keyof typeof EventIcon];

// Enum for all the authentication events
export const EventAuth = {
  LOGIN: 'login',
  LOGIN_SSO_FACEBOOK: 'loginSsoFacebook',
  LOGIN_SSO_GOOGLE: 'loginSsoGoogle',
  LOGIN_SSO_DISCORD: 'loginSsoDiscord',
  LOGOUT: 'logout',
  REGISTER: 'register'
} as const;

export type EventAuth = typeof EventAuth[keyof typeof EventAuth];