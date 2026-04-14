<template>
  <div>
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur dolores
    voluptatibus distinctio atque molestias quos dolorem ex eaque asperiores.
    Mollitia veniam aperiam ipsum nihil, libero officiis laudantium provident
    facilis quo quam sunt nostrum, vel consequatur modi illum cupiditate nisi
    maxime numquam! Consequuntur, necessitatibus vero! Quia libero excepturi
    dolorem placeat praesentium! Praesentium quaerat nam tenetur hic, deserunt
    vero repellat omnis repudiandae, corporis nemo commodi officia doloribus
    mollitia eaque. Ea accusantium, esse quam dolores aliquam impedit eaque,
    dolore officiis ab deleniti suscipit illum vero cum ducimus repellendus
    dolor unde rem quas rerum sint quis odio! Similique distinctio voluptatum a
    quisquam? Obcaecati, ab?
  </div>
</template>
<script>
import { debounce } from "./utils";

export default {
  data() {
    return {
      data: { name: "age", age: 13 },
    };
  },
  methods: {
    input: debounce(function (e, c, d) {
      console.log("thsi", this, c, d);
    }, 2000),
  },
};
</script>

<style scoped>
div {
  border: 1px solid;
  height: 100px;
}
</style>
>
