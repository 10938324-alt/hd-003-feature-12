<template>
  <div class="review-list">
    <h3>{{ title }}</h3>
    <div v-if="tagStats.length" class="tag-distribution">
      <span v-for="stat in tagStats" :key="stat.tag" class="tag-stat">
        {{ stat.tag }} ({{ stat.count }})
      </span>
    </div>
    <article v-for="review in reviews" :key="review.id" class="review-item">
      <div class="review-header">
        <div class="review-header-left">
          <strong>{{ review[nameKey] }}</strong>
          <span class="auth-badge" v-if="review.isAuthenticated">已认证服务</span>
        </div>
        <span>{{ review.score }} ★ · {{ review.date }}</span>
      </div>
      <div v-if="review.tags && review.tags.length" class="review-tags">
        <span v-for="tag in review.tags" :key="tag" class="tag-pill">{{ tag }}</span>
      </div>
      <p>{{ review.text }}</p>
    </article>
    <p v-if="!reviews.length" class="muted-row">暂无评价</p>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { tagDistribution } from '../services/petShareService';

const props = defineProps({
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

const tagStats = computed(() => tagDistribution(props.reviews));
</script>
