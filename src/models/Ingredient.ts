export interface IngredientProps {
  name: string;
  /** Use 0 for "to taste" style ingredients. */
  quantity: number;
  unit: string;
}

export class Ingredient {
  readonly name: string;
  readonly quantity: number;
  readonly unit: string;

  constructor(props: IngredientProps) {
    this.name = props.name;
    this.quantity = props.quantity;
    this.unit = props.unit;
  }

  get hasQuantity(): boolean {
    return this.quantity > 0;
  }

  /** Returns a new Ingredient whose quantity is multiplied by `factor`. */
  scale(factor: number): Ingredient {
    return new Ingredient({
      name: this.name,
      quantity: this.quantity * factor,
      unit: this.unit,
    });
  }
}
