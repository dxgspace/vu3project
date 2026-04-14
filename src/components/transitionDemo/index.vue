<template>
  <div>
    <button @click="a = false">toltal</button>
    <transition name="demo">
      <div v-if="a">hello man</div>
    </transition>
  </div>
</template>
<script>
export default {
  data() {
    return {
      a: true,
    };
  },
  created() {
    console.log(this);
  },
};
</script>
<style>
.demo-enter {
  opacity: 1;
}

.demo-enter-active {
  transition: 5s;
}
.demo-leave-to {
  opacity: 0;
}
</style>
