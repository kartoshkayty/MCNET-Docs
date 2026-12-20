interface TagInfo {
  key: string;
  text: string;
  type: 'warning' | 'tip' | 'info' | 'danger';
  outline: boolean;
  icon?: 'deprecated' | 'experimental';
}

export type { TagInfo };
