<template>
  <section class="panel detail-panel">
    <div v-if="sitter" class="detail-content">
      <div class="panel-heading">
        <div>
          <p class="eyebrow">搭子详情</p>
          <h2>{{ sitter.name }}</h2>
        </div>
        <span class="count-badge">{{ sitter.orderCount }} 单</span>
      </div>

      <div class="detail-hero">
        <div class="detail-photo">
          <img v-if="sitter.photo" :src="sitter.photo" :alt="`${sitter.name} 的宠物照`" />
          <span v-else>{{ sitter.name.slice(0, 1) }}</span>
        </div>
        <div>
          <p>{{ sitter.bio }}</p>
          <p class="contact-line">联系方式：{{ sitter.phone }}</p>
          <div class="score-line">
            <strong>{{ averageRating(sitter.ownerReviews) || '暂无评分' }}</strong>
            <span>好评率 {{ positiveRate(sitter.ownerReviews) }}%</span>
          </div>
        </div>
      </div>

      <dl class="meta-grid">
        <div>
          <dt>服务类型</dt>
          <dd>{{ sitter.services.join('、') }}</dd>
        </div>
        <div>
          <dt>覆盖区域</dt>
          <dd>{{ sitter.areas.join('、') }}</dd>
        </div>
        <div>
          <dt>收费</dt>
          <dd>{{ sitter.free ? '免费互助' : sitter.price }}</dd>
        </div>
      </dl>

      <div class="select-box">
        <select v-model="requestId">
          <option value="">选择一个需求</option>
          <option v-for="request in openRequests" :key="request.id" :value="request.id">
            {{ request.ownerName }} · {{ request.petType }} · {{ request.area }}
          </option>
        </select>
        <button class="primary-button small-button" type="button" :disabled="!requestId" @click="selectSitter">
          选定搭子
        </button>
      </div>

      <ReviewForm title="主人评价搭子" name-label="主人称呼" @submit="emit('owner-review', $event)" />
      <ReviewForm title="搭子反评主人" name-label="主人称呼" @submit="emit('counter-review', $event)" />

      <ReviewList title="主人评价" :reviews="sitter.ownerReviews" name-key="from" />
      <ReviewList title="搭子反评" :reviews="sitter.ownerCounterReviews" name-key="owner" />
    </div>

    <div v-else class="empty-state">
      <h2>选择一位搭子查看详情</h2>
      <p>详情中可查看联系方式、照片、评价，并把搭子选定到某条拼养需求。</p>
    </div>
  </section>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import { averageRating, positiveRate } from '../services/petShareService';
import ReviewForm from './ReviewForm.vue';
import ReviewList from './ReviewList.vue';

const props = defineProps({
  sitter: {
    type: Object,
    default: null,
  },
  requests: {
    type: Array,
    required: true,
  },
});

const emit = defineEmits(['assign', 'owner-review', 'counter-review']);

const requestId = ref('');

const openRequests = computed(() =>
  props.requests.filter((request) => !request.selectedSitterId || request.selectedSitterId === props.sitter?.id),
);

watch(
  () => props.sitter?.id,
  () => {
    requestId.value = '';
  },
);

function selectSitter() {
  emit('assign', requestId.value);
  requestId.value = '';
}
</script>
