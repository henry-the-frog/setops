// setops.js — Enhanced set operations

export class SuperSet extends Set {
  union(other) { return new SuperSet([...this, ...other]); }
  intersection(other) { return new SuperSet([...this].filter(x => other.has(x))); }
  difference(other) { return new SuperSet([...this].filter(x => !other.has(x))); }
  symmetricDifference(other) { return this.difference(other).union(new SuperSet([...other].filter(x => !this.has(x)))); }
  isSubsetOf(other) { return [...this].every(x => other.has(x)); }
  isSupersetOf(other) { return [...other].every(x => this.has(x)); }
  isDisjointFrom(other) { return this.intersection(other).size === 0; }
  equals(other) { return this.size === other.size && this.isSubsetOf(other); }
  map(fn) { return new SuperSet([...this].map(fn)); }
  filter(fn) { return new SuperSet([...this].filter(fn)); }
  reduce(fn, init) { return [...this].reduce(fn, init); }
  toArray() { return [...this]; }
  toJSON() { return [...this]; }
  static from(iterable) { return new SuperSet(iterable); }
}

// Functional API
export const union = (a, b) => new SuperSet([...a, ...b]);
export const intersection = (a, b) => new SuperSet([...a].filter(x => b.has(x)));
export const difference = (a, b) => new SuperSet([...a].filter(x => !b.has(x)));
export const symmetricDifference = (a, b) => union(difference(a, b), difference(b, a));
export const isSubset = (a, b) => [...a].every(x => b.has(x));
export const isSuperset = (a, b) => isSubset(b, a);
export const isDisjoint = (a, b) => ![...a].some(x => b.has(x));
export const equals = (a, b) => a.size === b.size && isSubset(a, b);

// Power set
export function powerSet(set) {
  const arr = [...set];
  const result = [];
  for (let i = 0; i < (1 << arr.length); i++) {
    const subset = new SuperSet();
    for (let j = 0; j < arr.length; j++) {
      if (i & (1 << j)) subset.add(arr[j]);
    }
    result.push(subset);
  }
  return result;
}

// Cartesian product
export function cartesianProduct(a, b) {
  const result = [];
  for (const x of a) for (const y of b) result.push([x, y]);
  return result;
}
