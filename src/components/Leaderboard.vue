<template>
  <section class="panel">
    <div class="panel-heading">
      <div>
        <p class="eyebrow">达人榜</p>
        <h2>宠物达人排行榜</h2>
      </div>
      <span class="count-badge">接单 + 好评</span>
    </div>

    <ol class="leaderboard">
      <li v-for="(sitter, index) in rankedSitters" :key="sitter.id">
        <span class="rank">{{ index + 1 }}</span>
        <div>
          <strong>{{ sitter.name }}</strong>
          <p>{{ sitter.orderCount }} 单 · 好评率 {{ positiveRate(sitter.ownerReviews) }}% · 均分 {{ averageRating(sitter.ownerReviews) || '新' }}</p>
        </div>
        <b>{{ sitterRankScore(sitter).toFixed(1) }}</b>
      </li>
    </ol>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { averageRating, positiveRate, rankSitters, sitterRankScore } from '../services/petShareService';

const props = defineProps({
  sitters: {
    type: Array,
    required: true,
  },
});

const rankedSitters = computed(() => rankSitters(props.sitters));
</script>
