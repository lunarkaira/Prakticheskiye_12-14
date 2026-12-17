<template>
  <div class="item-card" :class="item.status">
    <div>
      <h3>{{ item.title }}</h3>
      <p>{{ item.description }}</p>
      <span class="category">{{ item.category }}</span>
    </div>

    <button @click="emit('toggle', item.id)">
      {{ item.status === 'active' ? 'Выполнено' : 'Вернуть' }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  item: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['toggle'])
</script>