import assert from 'node:assert/strict';
import test from 'node:test';
import { getPagination, paginate } from './pagination.js';

test('pagination is disabled when no pagination query is supplied', () => {
  assert.deepEqual(getPagination({}), { enabled: false });
});

test('pagination query uses defaults and accepts a requested page and limit', () => {
  assert.deepEqual(getPagination({ page: '2', limit: '10' }), {
    enabled: true,
    page: 2,
    limit: 10
  });
  assert.deepEqual(getPagination({ limit: '20' }), {
    enabled: true,
    page: 1,
    limit: 20
  });
});

test('pagination query rejects invalid values and limits above 100', () => {
  assert.deepEqual(getPagination({ page: '0' }), {
    error: 'page must be a positive integer'
  });
  assert.deepEqual(getPagination({ limit: '101' }), {
    error: 'limit must be an integer between 1 and 100'
  });
});

test('paginate returns the requested slice and metadata', () => {
  assert.deepEqual(paginate(['a', 'b', 'c'], 2, 2), {
    data: ['c'],
    pagination: {
      page: 2,
      limit: 2,
      total: 3,
      totalPages: 2
    }
  });
});

test('paginate returns an empty page beyond the available results', () => {
  assert.deepEqual(paginate(['a'], 3, 10), {
    data: [],
    pagination: {
      page: 3,
      limit: 10,
      total: 1,
      totalPages: 1
    }
  });
});
