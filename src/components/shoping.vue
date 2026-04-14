<template>
  <div class="shoping-container">
    <div class="title">
      <table style="text-align: center">
        <tr>
          <th @click="gd.selectAll">
            <input type="checkbox" id="full" /><label for="full">全选</label>
          </th>
          <th>商品</th>
          <th>单元</th>
          <th>数量</th>
          <th>小计</th>
          <th>操作</th>
        </tr>
        <tr v-for="(item, index) in gd.goods" :key="index">
          <td>
            <input
              type="checkbox"
              name="goods"
              :value="index"
              v-model="item.isSlected"
            />
          </td>
          <td>{{ item.goodsName }}</td>
          <td>{{ item.price }}</td>
          <td>
            <button @click="gd.increaseNumber(index)">+</button
            ><input type="text" v-model="item.number" /><button
              @click="gd.decreaseNumber(index)"
            >
              -
            </button>
          </td>
          <td>{{ gd.getOneGoodTotalPrice(index) }}</td>
          <td><button @click="gd.goods.splice(index,1)">删除</button></td>
        </tr>
        <tr>
          <td colspan="3">全选</td>
          <td colspan="3">合计（不含运费）{{ result }}</td>
          <td colspan="3"><button>去结算</button></td>
        </tr>
      </table>
    </div>
    <div>{{ checkArr }}</div>
  </div>
</template>

<script setup>
import { computed, reactive, ref,  } from "vue";

let checkArr = ref([]);

let goods = ref([
  {
    id: "1",
    goodsName: "索力耳机",
    price: 163,
    number: 2,
    isSlected: false,
  },
  {
    id: "2",
    goodsName: "phone 14pros",
    price: 163,
    isSlected: false,
    number: 2,
  },
  {
    id: "3",
    goodsName: "小米汽车",
    price: 163,
    isSlected: false,
    number: 2,
  },
]);
class Goods {
  constructor(goods) {
    this.goods = goods;
  }
  increaseNumber(index) {
    this.goods[index].number += 1;
  }
  decreaseNumber(index) {
    this.goods[index].number -= 1;
  }

  getOneGoodNubmer(index) {
    return this.goods[index].number;
  }

  getOneGoodTotalPrice(index) {
    return this.getOneGoodNubmer(index) * this.goods[index].price;
  }

  getTotalNum() {
    let total = 0;
    this.goods.forEach((item) => {
      return (total += item.number);
    });
    return total;
  }

  getTotalPrice() {
    let num = ref(0);
    this.goods.forEach((item, index) => {
      if (item.isSlected) {
        num.value += this.getOneGoodTotalPrice(index);
      }
    });

    return num;
  }
  selectAll() {
    this.goods.forEach((item) => {
      console.log("全选");
      item.isSlected = !item.isSlected;
    });
  }

  getCheckedNumber() {
    return this.goods.filter((item) => {
      return item.isSlected;
    });
  }
}
let result = computed(()=>gd.getTotalPrice())
var gd = new Goods(goods.value);
</script>

<style lang="scss" scoped></style>
