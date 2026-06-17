<template>
  <form class="review-form" @submit.prevent="submitReview">
    <h3>{{ title }}</h3>
    <div class="review-row">
      <input v-model="form.from" required :placeholder="nameLabel" />
      <select v-model="form.score">
        <option v-for="score in ratingScores" :key="score" :value="score">{{ score }} 星</option>
      </select>
    </div>
    <textarea v-model="form.text" required rows="3" placeholder="写下本次服务体验" />
    <button class="ghost-button" type="submit">提交评价</button>
  </form>
</template>

<script setup>
import { reactive } from 'vue';
import { ratingScores } from '../domain/options';

defineProps({
  title: {
    type: String,
    required: true,
  },
  nameLabel: {
    type: String,
    required: true,
  },
});

const emit = defineEmits(['submit']);

const initialForm = () => ({
  from: '',
  score: 5,
  text: '',
});

const form = reactive(initialForm());

function submitReview() {
  emit('submit', {
    from: form.from,
    owner: form.from,
    score: form.score,
    text: form.text,
  });
  Object.assign(form, initialForm());
}
</script>
