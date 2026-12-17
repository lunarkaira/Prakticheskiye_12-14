<template>
  <div class="item-list">
    <ItemCard
      v-for="item in items"
      :key="item.id"
      :item="item"
      @toggle="emit('toggle', $event)"
    />

    <p v-if="items.length === 0" class="empty">
      {{ emptyMessage }}
    </p>
  </div>
</template>

<script setup>
import ItemCard from './ItemCard.vue'

defineProps({
  items: {
    type: Array,
    default: () => []
  },
  emptyMessage: {
    type: String,
    default: 'Задач пока нет'
  }
})

const emit = defineEmits(['toggle'])
</script>