import { ref, computed, onMounted } from 'vue'
import { normalizeItems, filterItems } from '../utils/itemUtils.js'

export function useItems(itemsData, uiStates) {
  const items = ref([])
  const loading = ref(true)
  const error = ref('')

  const selectedFilter = ref('all')
  const searchQuery = ref('')
  const formError = ref('')

  const visibleItems = computed(() =>
    filterItems(items.value, searchQuery.value, selectedFilter.value)
  )

  const completedCount = computed(() =>
    items.value.filter(item => item.status === 'completed').length
  )

  async function loadItems() {
    try {
      loading.value = true
      error.value = ''
      items.value = normalizeItems(itemsData)
    } catch (err) {
      error.value = 'Не удалось загрузить задачи'
      console.error(err)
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