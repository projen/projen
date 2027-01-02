/**
 * Produces a string when projen needs it.
 */
export interface IStringProducer {
  /**
   * Return the value, or `undefined` to leave it out.
   */
  produce(): string | undefined;
}

/**
 * Produces a number when projen needs it.
 */
export interface INumberProducer {
  /**
   * Return the value, or `undefined` to leave it out.
   */
  produce(): number | undefined;
}

/**
 * Produces a boolean when projen needs it.
 */
export interface IBooleanProducer {
  /**
   * Return the value, or `undefined` to leave it out.
   */
  produce(): boolean | undefined;
}

/**
 * Produces a list when projen needs it.
 */
export interface IListProducer {
  /**
   * Return the value, or `undefined` to leave it out.
   */
  produce(): any[] | undefined;
}

/**
 * Produces an object when projen needs it.
 */
export interface IObjectProducer {
  /**
   * Return the value, or `undefined` to leave it out.
   */
  produce(): { [key: string]: any } | undefined;
}

/**
 * Changes a string.
 */
export interface IStringMapper {
  /**
   * Return the new value.
   */
  map(value: string): string;
}

/**
 * Changes a number.
 */
export interface INumberMapper {
  /**
   * Return the new value.
   */
  map(value: number): number;
}

/**
 * Changes a boolean.
 */
export interface IBooleanMapper {
  /**
   * Return the new value.
   */
  map(value: boolean): boolean;
}

/**
 * Changes a whole list.
 */
export interface IListMapper {
  /**
   * Return the new list.
   */
  map(items: any[]): any[];
}

/**
 * Changes an object.
 */
export interface IObjectMapper {
  /**
   * Return the new object.
   */
  map(value: { [key: string]: any }): { [key: string]: any };
}

/**
 * Changes one item of a list.
 */
export interface IItemMapper {
  /**
   * Return the new item.
   */
  map(item: any): any;
}

/**
 * Picks items of a list.
 */
export interface IItemPredicate {
  /**
   * Return true to keep the item.
   */
  test(item: any): boolean;
}

/**
 * Orders items of a list.
 */
export interface IComparator {
  /**
   * Return a negative number if `a` comes first, a positive number if `b`
   * comes first, or 0 if they are equal.
   */
  compare(a: any, b: any): number;
}
