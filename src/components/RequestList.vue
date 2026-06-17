<template>
  <section class="panel">
    <div class="panel-heading">
      <div>
        <p class="eyebrow">需求池</p>
        <h2>拼养需求</h2>
      </div>
      <span class="count-badge">{{ requests.length }} 条</span>
    </div>

    <div class="list">
      <article v-for="request in requests" :key="request.id" class="request-card">
        <div class="card-topline">
          <strong>{{ request.petType }} · {{ request.breed }}</strong>
          <span
            :class="[
              'status',
              request.status === '已选定' ? 'status-done' : '',
              request.status === '已完成' ? 'status-completed' : '',
            ]"
          >
            {{ request.status }}
          </span>
        </div>
        <p>{{ request.age }} / {{ request.gender }} / {{ request.personality }}</p>
        <dl class="meta-grid">
          <div>
            <dt>时间</dt>
            <dd>{{ request.schedule }}</dd>
          </div>
          <div>
            <dt>地点</dt>
            <dd>{{ request.area }} · {{ request.address }}</dd>
          </div>
          <div>
            <dt>服务</dt>
            <dd>{{ request.services.join('、') }}</dd>
          </div>
          <div>
            <dt>联系</dt>
            <dd>{{ request.ownerName }} · {{ request.contact }}</dd>
          </div>
        </dl>
        <p v-if="request.selectedSitterId" class="selected-line">
          已选搭子：{{ sitterName(request.selectedSitterId) }}
        </p>
      </article>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  requests: {
    type: Array,
    required: true,
  },
  sitters: {
    type: Array,
    required: true,
  },
});

function sitterName(id) {
  return props.sitters.find((sitter) => sitter.id === id)?.name ?? '未知搭子';
}
</script>
