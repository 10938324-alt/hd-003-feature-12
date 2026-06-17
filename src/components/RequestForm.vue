<template>
  <form class="panel form-panel" @submit.prevent="submitForm">
    <div class="panel-heading">
      <div>
        <p class="eyebrow">主人发布</p>
        <h2>发布拼养需求</h2>
      </div>
      <span class="count-badge">localStorage</span>
    </div>

    <div class="form-grid">
      <FieldGroup label="主人称呼">
        <input v-model="form.ownerName" required placeholder="例如：周女士" />
      </FieldGroup>
      <FieldGroup label="联系方式">
        <input v-model="form.contact" required placeholder="手机号 / 微信 / 邮箱" />
      </FieldGroup>
      <FieldGroup label="宠物类型">
        <select v-model="form.petType" required>
          <option v-for="type in petTypes" :key="type" :value="type">{{ type }}</option>
        </select>
      </FieldGroup>
      <FieldGroup label="品种">
        <input v-model="form.breed" required placeholder="例如：柯基 / 英短" />
      </FieldGroup>
      <FieldGroup label="年龄">
        <input v-model="form.age" required placeholder="例如：2 岁" />
      </FieldGroup>
      <FieldGroup label="性别">
        <select v-model="form.gender" required>
          <option v-for="gender in genders" :key="gender" :value="gender">{{ gender }}</option>
        </select>
      </FieldGroup>
      <FieldGroup label="拼养时间">
        <input v-model="form.schedule" required placeholder="例如：7 月 1 日至 7 月 4 日" />
      </FieldGroup>
      <FieldGroup label="所在区域">
        <select v-model="form.area" required>
          <option v-for="area in areas" :key="area" :value="area">{{ area }}</option>
        </select>
      </FieldGroup>
      <FieldGroup label="小区或地点">
        <input v-model="form.address" required placeholder="例如：星澜小区" />
      </FieldGroup>
      <FieldGroup label="性格特点">
        <textarea v-model="form.personality" required rows="3" placeholder="亲人、胆小、是否怕生等" />
      </FieldGroup>
    </div>

    <div class="stack">
      <span class="field-title">服务需求</span>
      <MultiCheck v-model="form.services" :options="serviceTypes" />
    </div>

    <button class="primary-button" type="submit">发布需求</button>
  </form>
</template>

<script setup>
import { reactive } from 'vue';
import { areas, genders, petTypes, serviceTypes } from '../domain/options';
import { createRequest } from '../services/petShareService';
import FieldGroup from './FieldGroup.vue';
import MultiCheck from './MultiCheck.vue';

const emit = defineEmits(['create']);

const initialForm = () => ({
  ownerName: '',
  contact: '',
  petType: '狗',
  breed: '',
  age: '',
  gender: '未知',
  personality: '',
  schedule: '',
  area: '滨江',
  address: '',
  services: ['只遛狗'],
});

const form = reactive(initialForm());

function submitForm() {
  if (!form.services.length) {
    return;
  }

  emit('create', createRequest(form));
  Object.assign(form, initialForm());
}
</script>
