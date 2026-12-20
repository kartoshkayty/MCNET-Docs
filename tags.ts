import type { TagInfo } from './theme/components/Tag/TagInfo';

/**
 * Override default or add custom tags
 * Example:
 *{
 *  key: 'test',
 *  text: 'This is test tag',
 *  type: 'danger',
 *  outline: true,
 *  icon: 'deprecated',
 *}
 */
export const tags: TagInfo[] = [
  {
    key: 'deprecated',
    text: 'окончен',
    type: 'danger',
    outline: false,
  },
  {
    key: 'new',
    text: 'новое',
    type: 'tip',
    outline: false,
  },
];
