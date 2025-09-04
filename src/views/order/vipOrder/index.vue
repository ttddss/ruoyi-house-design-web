<template>
    <div class="vip-order-container">
        <div>vip详情</div>
        <div>付款周期</div>
        <div>
            <el-button>下单</el-button>
        </div>
    </div>

</template>

<script setup>
import { listVip } from "@/api/member/vip";

const vipList = ref([]);




</script>
<style lang='scss' scoped>

.vip-order-container {
    font-size: 14px;
    color: #888888;
    background-color: #F5F5F5;
    height: 800px;
    padding-left: 15px;


}



</style>
