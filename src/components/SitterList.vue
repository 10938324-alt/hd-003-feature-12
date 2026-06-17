<template>
  <section class="panel">
    <div class="panel-heading">
      <div>
        <p class="eyebrow">搭子库</p>
        <h2>可联系搭子</h2>
      </div>
      <span class="count-badge">{{ sitters.length }} 位</span>
    </div>

    <div class="sitter-grid">
      <article
        v-for="sitter in sitters"
        :key="sitter.id"
        :class="['sitter-card', selectedId === sitter.id ? 'active-card' : '']"
      >
        <button class="card-button" type="button" @click="emit('select', sitter.id)">
          <div class="avatar">
            <img v-if="sitter.photo" :src="sitter.photo" :alt="`${sitter.name} 的宠物照`" />
            <span v-else>{{ sitter.name.slice(0, 1) }}</span>
          </div>
          <div class="sitter-summary">
            <div class="card-topline">
              <strong>{{ sitter.name }}</strong>
              <span>{{ averageRating(sitter.ownerReviews) || '新' }} ★</span>
            </div>
            <p>{{ sitter.bio }}</p>
            <div class="tag-row">
              <span v-for="service in sitter.services" :key="service">{{ service }}</span>
            </div>
            <div class="muted-row">{{ sitter.areas.join('、') }} · {{ sitter.free ? '免费互助' : sitter.price }}</div>
          </div>
        </button>
      </article>
    </div>
  </section>
</template>

<script setup>
import { averageRating } from '../services/petShareService';

defineProps({
  sitters: {
    type: Array,
    required: true,
  },
  selectedId: {
    type: String,
    required: true,
  },
});

const emit = defineEmits(['select']);
</script>
