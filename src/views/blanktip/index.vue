<template>
    <div class="blank-tip-container">
        <img class="nodata-img" src="@/assets/images/nodata.png"/>
        <div>{{ tip }}</div>
    </div>

</template>

<script setup>


const props = defineProps({
    tip: {
        type: String,
        default: "无数据"
    }
});

</script>
<style lang='scss' scoped>

.blank-tip-container {
    margin: 10px auto;
    font-size: 14px;
    color: #888888;
    text-align: center;
    align-content: center;
    background-color: white;
    height: 500px;
}
</style>
