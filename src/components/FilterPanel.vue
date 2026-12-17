<template>
  <div class="filter-panel">
    <input
      v-model="search"
      type="text"
      placeholder="Поиск задач..."
      @input="$emit('search', search)"
    />

    <select
      :value="selectedFilter"
      @change="$emit('filter', $event.target.value)"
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

<script>
export default {
  name: 'FilterPanel',
  props: {
    filters: Array,
    selectedFilter: String
  },
  data() {
    return {
      search: ''
    }
  },
  emits: ['search', 'filter']
}
</script>