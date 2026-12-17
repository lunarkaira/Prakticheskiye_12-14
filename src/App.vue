<template>
  <main class="app">
    <header class="header">
      <div>
        <span class="eyebrow">PERSONAL ORGANIZER</span>
        <h1>Мой список задач</h1>
        <p>Планируй, выполняй, достигай.</p>
      </div>

      <div class="counter">
        <strong>{{ completedCount }}/{{ items.length }}</strong>
        <span>выполнено</span>
      </div>
    </header>

    <section class="form-section">
      <h2>Новая задача</h2>

      <form @submit.prevent="addItem">
        <input
          v-model="newTitle"
          type="text"
          placeholder="Название задачи"
        />

        <p v-if="formError" class="error">
          {{ formError }}
        </p>

        <input
          v-model="newDescription"
          type="text"
          placeholder="Описание задачи"
        />

        <input
          v-model="newCategory"
          type="text"
          placeholder="Категория"
        />

        <button type="submit">Добавить задачу</button>
      </form>
    </section>

    <section class="tasks-section">
      <div class="section-heading">
        <h2>Мои задачи</h2>
        <span>{{ visibleItems.length }} записей</span>
      </div>

      <FilterPanel
        :filters="filters"
        :selected-filter="selectedFilter"
        @search="searchQuery = $event"
        @filter="selectedFilter = $event"
      />

      <p v-if="loading" class="message">
        {{ uiStates.loading }}
      </p>

      <p v-else-if="error" class="error">
        {{ error }}
      </p>

      <template v-else>
        <p class="success">{{ uiStates.success }}</p>

        <ItemList
          :items="visibleItems"
          :empty-message="uiStates.empty"
          @toggle="toggleItem"
        />
      </template>
    </section>

    <footer>
      Практическая работа №12 · Vue 3 · Options API
    </footer>
  </main>
</template>

<script>
import itemsData from './data/items.json'
import filtersData from './data/filters.json'
import uiStates from './data/ui_states.json'

import FilterPanel from './components/FilterPanel.vue'
import ItemList from './components/ItemList.vue'

export default {
  name: 'App',

  components: {
    FilterPanel,
    ItemList
  },

  data() {
    return {
      items: [],
      filters: filtersData,
      uiStates,
      selectedFilter: 'all',
      searchQuery: '',
      loading: true,
      error: '',
      newTitle: '',
      newDescription: '',
      newCategory: '',
      formError: ''
    }
  },

  computed: {
    visibleItems() {
      const query = this.searchQuery.trim().toLowerCase()

      return this.items.filter(item => {
        const matchesFilter =
          this.selectedFilter === 'all' ||
          item.status === this.selectedFilter

        const matchesSearch =
          item.title.toLowerCase().includes(query) ||
          (item.description || '').toLowerCase().includes(query) ||
          (item.category || '').toLowerCase().includes(query)

        return matchesFilter && matchesSearch
      })
    },

    completedCount() {
      return this.items.filter(
        item => item.status === 'completed'
      ).length
    }
  },

  mounted() {
    this.loadItems()
  },

  methods: {
    loadItems() {
      try {
        this.items = itemsData.map(item => ({
          ...item,
          title: item.title || 'Без названия',
          description: item.description || '',
          category: item.category || 'Без категории',
          status: item.status === 'completed'
            ? 'completed'
            : 'active'
        }))

        this.error = ''
      } catch (err) {
        this.error = this.uiStates.error
      } finally {
        this.loading = false
      }
    },

    toggleItem(id) {
      this.items = this.items.map(item => {
        if (item.id === id) {
          return {
            ...item,
            status: item.status === 'active'
              ? 'completed'
              : 'active'
          }
        }

        return item
      })
    },

    addItem() {
      if (!this.newTitle.trim()) {
        this.formError = 'Введите название задачи'
        return
      }

      const newItem = {
        id: Date.now(),
        title: this.newTitle.trim(),
        description: this.newDescription.trim(),
        category: this.newCategory.trim() || 'Без категории',
        status: 'active'
      }

      this.items.push(newItem)

      this.newTitle = ''
      this.newDescription = ''
      this.newCategory = ''
      this.formError = ''
      this.selectedFilter = 'all'
      this.searchQuery = ''
    }
  }
}
</script>