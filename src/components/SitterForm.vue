<template>
  <form class="panel form-panel" @submit.prevent="submitForm">
    <div class="panel-heading">
      <div>
        <p class="eyebrow">搭子入驻</p>
        <h2>注册成为宠物搭子</h2>
      </div>
      <span class="count-badge">照片可选</span>
    </div>

    <div class="form-grid">
      <FieldGroup label="姓名或昵称">
        <input v-model="form.name" required placeholder="例如：林小满" />
      </FieldGroup>
      <FieldGroup label="联系方式">
        <input v-model="form.phone" required placeholder="手机号 / 微信" />
      </FieldGroup>
      <FieldGroup label="收费标准">
        <input v-model="form.price" required placeholder="例如：35 元/次，或免费互助" />
      </FieldGroup>
      <label class="toggle-line">
        <input v-model="form.free" type="checkbox" />
        <span>愿意免费互助</span>
      </label>
      <FieldGroup label="个人简介">
        <textarea v-model="form.bio" required rows="4" placeholder="养宠经验、可服务时间、照看偏好等" />
      </FieldGroup>
      <FieldGroup label="宠物照">
        <input accept="image/*" type="file" @change="loadPhoto" />
      </FieldGroup>
    </div>

    <div class="stack">
      <span class="field-title">可提供服务</span>
      <MultiCheck v-model="form.services" :options="serviceTypes" />
    </div>

    <div class="stack">
      <span class="field-title">可覆盖区域</span>
      <MultiCheck v-model="form.areas" :options="areas" />
    </div>

    <div v-if="form.photo" class="photo-preview">
      <img :src="form.photo" alt="宠物照预览" />
      <button type="button" class="ghost-button" @click="form.photo = ''">移除照片</button>
    </div>

    <button class="primary-button" type="submit">注册搭子</button>
  </form>
</template>

<script setup>
import { reactive } from 'vue';
import { areas, serviceTypes } from '../domain/options';
import { createSitter } from '../services/petShareService';
import FieldGroup from './FieldGroup.vue';
import MultiCheck from './MultiCheck.vue';

const emit = defineEmits(['create']);

const initialForm = () => ({
  name: '',
  phone: '',
  services: ['上门喂食'],
  areas: ['滨江'],
  price: '',
  free: false,
  bio: '',
  photo: '',
});

const form = reactive(initialForm());

function loadPhoto(event) {
  const file = event.target.files?.[0];

  if (!file) {
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    form.photo = String(reader.result);
  };
  reader.readAsDataURL(file);
}

function submitForm() {
  if (!form.services.length || !form.areas.length) {
    return;
  }

  emit('create', createSitter(form));
  Object.assign(form, initialForm());
}
</script>
