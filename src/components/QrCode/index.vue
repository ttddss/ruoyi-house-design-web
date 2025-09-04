<template>
  <div>
      <canvas ref="qrCodeRef"></canvas>
  </div>
</template>

<script setup>
import QRCode from 'qrcode'

const props = defineProps({
    // 二维码的内容
    text: {
        type: String,
        required: true
    },
    // 二维码的宽度
    width: {
        type: Number,
        default: 200
    },
    // 二维码的边距
    margin: {
        type: Number,
        default: 2
    }
});

const qrCodeRef = ref(null);

async function generateQrCode() {
    try {
        if (!props.text) {
            return;
        }
        await QRCode.toCanvas(qrCodeRef.value, props.text, {
            width: props.width,
            margin: props.margin
        });
    } catch (err) {
        console.error('生成二维码失败:', err);
    }
}

onMounted(() => {
    generateQrCode();
})


// 监听图纸分类选择状态改变(侧边栏也可以选择分类，这里主要监听侧边栏点击图纸分类的改变)
watch(() => props.text, async val => {
    await generateQrCode(val);
},{ deep: true });

</script>

<style scoped lang="scss">
canvas {
  display: block;
  margin: 0 auto;
}
</style>
