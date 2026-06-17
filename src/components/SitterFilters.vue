<template>
  <section class="panel filters-panel">
    <div class="panel-heading compact-heading">
      <div>
        <p class="eyebrow">精准匹配</p>
        <h2>筛选搭子</h2>
      </div>
      <button class="ghost-button" type="button" @click="emit('reset')">重置</button>
    </div>

    <div class="filter-row">
      <label>
        <span>宠物类型</span>
        <select :value="filters.petType" @change="updateFilter('petType', $event.target.value)">
          <option value="">不限</option>
          <option v-for="type in petTypes" :key="type" :value="type">{{ type }}</option>
        </select>
      </label>
      <label>
        <span>区域</span>
        <select :value="filters.area" @change="updateFilter('area', $event.target.value)">
          <option value="">不限</option>
          <option v-for="area in areas" :key="area" :value="area">{{ area }}</option>
        </select>
      </label>
      <label>
        <span>服务</span>
        <select :value="filters.service" @change="updateFilter('service', $event.target.value)">
          <option value="">不限</option>
          <option v-for="service in serviceTypes" :key="service" :value="service">{{ service }}</option>
        </select>
      </label>
    </div>
  </section>
</template>

<script setup>
import { areas, petTypes, serviceTypes } from '../domain/options';

const props = defineProps({
  filters: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(['update', 'reset']);

function updateFilter(key, value) {
  emit('update', {
    ...props.filters,
    [key]: value,
  });
}
</script>
