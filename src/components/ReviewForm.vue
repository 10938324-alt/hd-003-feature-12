<template>
  <form class="review-form" @submit.prevent="submitReview">
    <h3>{{ title }} <span v-if="isAuthenticated" class="auth-badge">已认证服务</span></h3>
    <div class="review-row">
      <input v-model="form.from" required :placeholder="nameLabel" />
      <select v-model="form.score">
        <option v-for="score in ratingScores" :key="score" :value="score">{{ score }} 星</option>
      </select>
    </div>
    <div class="tags-section">
      <label class="tags-label">服务标签<span class="required"> *</span></label>
      <MultiCheck :options="reviewTags" v-model="form.tags" />
      <p v-if="validationError" class="error-text">{{ validationError }}</p>
    </div>
    <textarea v-model="form.text" required rows="3" placeholder="写下本次服务体验" />
    <button class="ghost-button" type="submit">提交评价</button>
  </form>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { ratingScores, reviewTags } from '../domain/options';
import MultiCheck from './MultiCheck.vue';

defineProps({
  title: {
    type: String,
    required: true,
  },
  nameLabel: {
    type: String,
    required: true,
  },
  isAuthenticated: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['submit']);

const validationError = ref('');

const initialForm = () => ({
  from: '',
  score: 5,
  text: '',
  tags: [],
});

const form = reactive(initialForm());

function submitReview() {
  if (!form.tags || form.tags.length === 0) {
    validationError.value = '请至少选择一个服务标签';
    return;
  }
  validationError.value = '';
  emit('submit', {
    from: form.from,
    owner: form.from,
    score: form.score,
    text: form.text,
    tags: form.tags,
  });
  Object.assign(form, initialForm());
}
</script>
