function parsePositiveInteger(value, fallback) {
  if (value === undefined) return fallback;
  if (typeof value !== 'string' || !/^\d+$/.test(value)) return null;

  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
}

export function getPagination(query) {
  const enabled = query.page !== undefined || query.limit !== undefined;
  if (!enabled) return { enabled: false };

  const page = parsePositiveInteger(query.page, 1);
  if (page === null) {
    return { error: 'page must be a positive integer' };
  }

  const limit = parsePositiveInteger(query.limit, 50);
  if (limit === null || limit > 100) {
    return { error: 'limit must be an integer between 1 and 100' };
  }

  return { enabled: true, page, limit };
}

export function paginate(items, page, limit) {
  const total = items.length;
  const start = Math.min((page - 1) * limit, total);

  return {
    data: items.slice(start, start + limit),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  };
}
