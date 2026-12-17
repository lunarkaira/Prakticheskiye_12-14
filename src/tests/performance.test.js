import { describe, it, expect } from 'vitest'
import { measureFiltering, generateTestItems } from '../utils/performance.js'

describe('Performance checks', () => {
  it('фильтрует список из 1000 задач', () => {
    const items = generateTestItems(1000)
    const result = measureFiltering(items, 'Задача 1')

    expect(result.result.length).toBeGreaterThan(0)
    expect(result.duration).toBeGreaterThanOrEqual(0)

    console.log('1000 задач:', result.duration, 'мс')
  })

  it('выполняет поиск по 5000 задачам', () => {
    const items = generateTestItems(5000)
    const result = measureFiltering(items, 'Задача 5')

    expect(result.result.length).toBeGreaterThan(0)
    expect(result.duration).toBeGreaterThanOrEqual(0)

    console.log('5000 задач:', result.duration, 'мс')
  })
})