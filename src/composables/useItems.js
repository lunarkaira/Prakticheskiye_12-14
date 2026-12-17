import { ref, computed, onMounted } from 'vue'

export function useItems(itemsData, uiStates) {
  const items = ref([])
  const loading = ref(true)
  const error = ref('')

  const selectedFilter = ref('all')
  const searchQuery = ref('')
  const formError = ref('')

  const visibleItems = computed(() => {
    const query = searchQuery.value.trim().toLowerCase()

    return items.value.filter(item => {
      const matchesFilter =
        selectedFilter.value === 'all' ||
        item.status === selectedFilter.value

      const matchesSearch =
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)

      return matchesFilter && matchesSearch
    })
  })

  const completedCount = computed(() =>
    items.value.filter(item => item.status === 'completed').length
  )

  function loadItems() {
    try {
      if (!Array.isArray(itemsData)) {
        throw new Error('Invalid items data')
      }

      items.value = itemsData
        .filter(item => item && typeof item === 'object')
        .map(item => ({
          ...item,
          title: typeof item.title === 'string' && item.title.trim()
            ? item.title.trim()
            : 'Без названия',
          description: typeof item.description === 'string'
            ? item.description
            : '',
          category: typeof item.category === 'string' && item.category.trim()
            ? item.category.trim()
            : 'Без категории',
          status: item.status === 'completed'
            ? 'completed'
            : 'active'
        }))

      error.value = ''
    } catch (err) {
      items.value = []
      error.value = uiStates.error
    } finally {
      loading.value = false
    }
  }

  function toggleItem(id) {
    items.value = items.value.map(item => {
      if (item.id === id) {
        return {
          ...item,
          status: item.status === 'active' ? 'completed' : 'active'
        }
      }

      return item
    })
  }

  function addItem(title, category) {
    if (!title.trim()) {
      formError.value = 'Введите название задачи'
      return false
    }

    items.value.push({
      id: Date.now(),
      title: title.trim(),
      description: '',
      category: category.trim() || 'Без категории',
      status: 'active'
    })

    formError.value = ''
    selectedFilter.value = 'all'
    searchQuery.value = ''

    return true
  }

  onMounted(loadItems)

  return {
    items,
    loading,
    error,
    selectedFilter,
    searchQuery,
    formError,
    visibleItems,
    completedCount,
    toggleItem,
    addItem
  }
}