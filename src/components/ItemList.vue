<template>
  <div class="item-list">
    <ItemCard
      v-for="item in items"
      :key="item.id"
      :item="item"
      @toggle="$emit('toggle', $event)"
    />

    <p v-if="items.length === 0" class="empty">
      {{ emptyMessage }}
    </p>
  </div>
</template>

<script>
import ItemCard from './ItemCard.vue'

export default {
  name: 'ItemList',
  components: {
    ItemCard
  },
  props: {
    items: Array,
    emptyMessage: String
  },
  emits: ['toggle']
}
</script>