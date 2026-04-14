<template>
  <div>
    <slot name="default" :data="data">默认</slot>
  </div>
</template>
<script>
export default {
  data() {
    return {
      data: { name: "age", age: 13 },
    };
  },
  created(){
    console.log(this)
  }
};
</script>
