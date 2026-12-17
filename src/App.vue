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

      <form @submit.prevent="handleAddItem">
        <input
          v-model="newTitle"
          type="text"
          placeholder="Название задачи"
        />

        <input
          v-model="newCategory"
          type="text"
          placeholder="Категория"
        />

        <button type="submit">Добавить задачу</button>
      </form>

      <p v-if="formError" class="error">{{ formError }}</p>
    </section>

    <section class="tasks-section">
      <div class="section-heading">
        <h2>Мои задачи</h2>
        <span>{{ visibleItems.length }} записей</span>
      </div>

      <FilterPanel
        :filters="filters"
        :selected-filter="selectedFilter"
        :search-query="searchQuery"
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
      Практическая работа №13 · Vue 3 · Composition API
    </footer>
  </main>
</template>

<script setup>
import { ref } from 'vue'

import itemsData from './data/items.json'
import filtersData from './data/filters.json'
import uiStates from './data/ui_states.json'

import FilterPanel from './components/FilterPanel.vue'
import ItemList from './components/ItemList.vue'

import { useItems } from './composables/useItems'

const filters = filtersData

const newTitle = ref('')
const newCategory = ref('')

const {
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
} = useItems(itemsData, uiStates)

function handleAddItem() {
  const added = addItem(newTitle.value, newCategory.value)

  if (added) {
    newTitle.value = ''
    newCategory.value = ''
  }
}
</script>