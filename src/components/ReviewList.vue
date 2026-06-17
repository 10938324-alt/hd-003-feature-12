<template>
  <div class="review-list">
    <h3>{{ title }}</h3>
    <article v-for="review in reviews" :key="review.id" class="review-item">
      <div>
        <strong>{{ review[nameKey] }}</strong>
        <span>{{ review.score }} ★ · {{ review.date }}</span>
      </div>
      <p>{{ review.text }}</p>
    </article>
    <p v-if="!reviews.length" class="muted-row">暂无评价</p>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  reviews: {
    type: Array,
    required: true,
  },
  nameKey: {
    type: String,
    required: true,
  },
});
</script>
