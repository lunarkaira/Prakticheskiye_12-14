import { filterItems } from './itemUtils.js'

export function measureFiltering(items, query, status = 'all') {
  const start = performance.now()

  const result = filterItems(items, query, status)

  const end = performance.now()

  return {
    result,
    duration: Number((end - start).toFixed(3))
  }
}

export function generateTestItems(count) {
  return Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    title: `Задача ${index + 1}`,
    description: `Описание задачи ${index + 1}`,
    category: index % 2 === 0 ? 'Учёба' : 'Работа',
    status: index % 3 === 0 ? 'completed' : 'active'
  }))
}