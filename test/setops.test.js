import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SuperSet, union, intersection, difference, symmetricDifference, isSubset, isSuperset, isDisjoint, equals, powerSet, cartesianProduct } from '../src/index.js';

const A = new SuperSet([1, 2, 3, 4]);
const B = new SuperSet([3, 4, 5, 6]);

describe('Union', () => {
  it('should combine sets', () => assert.deepEqual([...union(A, B)].sort(), [1, 2, 3, 4, 5, 6]));
  it('should work as method', () => assert.equal(A.union(B).size, 6));
});

describe('Intersection', () => {
  it('should find common elements', () => assert.deepEqual([...intersection(A, B)].sort(), [3, 4]));
  it('should work as method', () => assert.equal(A.intersection(B).size, 2));
});

describe('Difference', () => {
  it('should find elements in A not in B', () => assert.deepEqual([...difference(A, B)].sort(), [1, 2]));
  it('should work as method', () => assert.deepEqual([...A.difference(B)].sort(), [1, 2]));
});

describe('Symmetric Difference', () => {
  it('should find elements in exactly one set', () => {
    assert.deepEqual([...symmetricDifference(A, B)].sort(), [1, 2, 5, 6]);
  });
});

describe('Subset/Superset', () => {
  it('should detect subset', () => {
    assert.ok(isSubset(new SuperSet([1, 2]), A));
    assert.ok(!isSubset(A, new SuperSet([1, 2])));
  });
  it('should detect superset', () => assert.ok(isSuperset(A, new SuperSet([1, 2]))));
  it('should work as method', () => assert.ok(new SuperSet([1, 2]).isSubsetOf(A)));
});

describe('Disjoint', () => {
  it('should detect disjoint sets', () => {
    assert.ok(isDisjoint(new SuperSet([1, 2]), new SuperSet([3, 4])));
    assert.ok(!isDisjoint(A, B));
  });
});

describe('Equals', () => {
  it('should detect equal sets', () => {
    assert.ok(equals(new SuperSet([1, 2, 3]), new SuperSet([3, 2, 1])));
    assert.ok(!equals(A, B));
  });
});

describe('Power set', () => {
  it('should generate all subsets', () => {
    const ps = powerSet(new SuperSet([1, 2, 3]));
    assert.equal(ps.length, 8); // 2^3
    assert.ok(ps.some(s => s.size === 0));
    assert.ok(ps.some(s => s.size === 3));
  });
});

describe('Cartesian product', () => {
  it('should generate pairs', () => {
    const result = cartesianProduct(new SuperSet([1, 2]), new SuperSet(['a', 'b']));
    assert.equal(result.length, 4);
    assert.deepEqual(result[0], [1, 'a']);
  });
});

describe('SuperSet extras', () => {
  it('should map', () => assert.deepEqual([...A.map(x => x * 2)].sort(), [2, 4, 6, 8]));
  it('should filter', () => assert.deepEqual([...A.filter(x => x > 2)].sort(), [3, 4]));
  it('should reduce', () => assert.equal(A.reduce((s, x) => s + x, 0), 10));
  it('should toArray', () => assert.equal(A.toArray().length, 4));
});
