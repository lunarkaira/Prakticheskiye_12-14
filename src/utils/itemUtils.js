export function normalizeItems(source) {
  if (!Array.isArray(source)) return [];

  return source
    .filter(item => item && typeof item === 'object' && !Array.isArray(item))
    .filter(item => item.id !== undefined && item.id !== null)
    .map(item => ({
      id: item.id,
      title:
        typeof item.title === 'string' && item.title.trim()
          ? item.title.trim()
          : 'Без названия',
      description:
        typeof item.description === 'string' ? item.description : '',
      category:
        typeof item.category === 'string' && item.category.trim()
          ? item.category.trim()
          : 'Без категории',
      status: item.status === 'completed' ? 'completed' : 'active'
    }));
}

export function filterItems(items, query = '', status = 'all') {
  const normalizedQuery = query.trim().toLowerCase();

  return items.filter(item => {
    const matchesQuery =
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery);

    const matchesStatus =
      status === 'all' || item.status === status;

    return matchesQuery && matchesStatus;
  });
}