<template>
  <div class="filter-panel">
    <input
      :value="searchQuery"
      type="text"
      placeholder="Поиск задач..."
      @input="emit('search', $event.target.value)"
    />

    <select
      :value="selectedFilter"
      @change="emit('filter', $event.target.value)"
    >
      <option
        v-for="filter in filters"
        :key="filter.value"
        :value="filter.value"
      >
        {{ filter.label }}
      </option>
    </select>
  </div>
</template>

<script setup>
defineProps({
  filters: {
    type: Array,
    default: () => []
  },
  selectedFilter: {
    type: String,
    default: 'all'
  },
  searchQuery: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['search', 'filter'])
</script>