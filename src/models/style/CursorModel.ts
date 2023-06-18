export const Cursor = {
    AUTO: 'auto',
    DEFAULT: 'default',
    POINTER: 'pointer',
    TEXT: 'text',
    MOVE: 'move',
    NOT_ALLOWED: 'not-allowed',
    GRAB: 'grab',
    GRABBING: 'grabbing',
    RESIZE_HORIZONTAL: 'ew-resize',
    RESIZE_VERTICAL: 'ns-resize',
    RESIZE_ALL: 'nwse-resize',
    RESIZE_NESW: 'nesw-resize',
    RESIZE_NWSE: 'nwse-resize',
  } as const;

  export type Cursor = typeof Cursor[keyof typeof Cursor];
