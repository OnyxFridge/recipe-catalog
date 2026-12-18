import type { CategoryId } from './types';

export interface CategoryProps {
  id: CategoryId;
  name: string;
  description: string;
  emoji: string;
  accent: string;
}

export class Category {
  readonly id: CategoryId;
  readonly name: string;
  readonly description: string;
  readonly emoji: string;
  /** Tailwind classes for the card background. */
  readonly accent: string;

  constructor(props: CategoryProps) {
    this.id = props.id;
    this.name = props.name;
    this.description = props.description;
    this.emoji = props.emoji;
    this.accent = props.accent;
  }
}
