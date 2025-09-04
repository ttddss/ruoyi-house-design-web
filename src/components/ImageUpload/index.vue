<template>
  <div>
      <image-upload-local v-if="data.fileUploadWay != '1'" v-model="data.fileUrl" :fileType="props.fileType"  :fileSize="props.fileSize" :bizType="props.bizType" :limit="props.limit"/>
      <image-upload-oss v-if="data.fileUploadWay == '1'" v-model="data.fileUrl" :fileType="props.fileType"  :fileSize="props.fileSize" :bizType="props.bizType" :limit="props.limit"/>
  </div>
</template>

<script setup>
import cache from '@/plugins/cache'

const props = defineProps({
  modelValue: [String, Object, Array],
  // 图片数量限制
  limit: {
    type: Number,
    default: 5,
  },
  // 大小限制(MB)
  fileSize: {
    type: Number,
    default: 5,
  },
  // 文件类型, 例如['png', 'jpg', 'jpeg']
  fileType: {
    type: Array,
    default: () => ["png", "jpg", "jpeg"],
  },
  // 是否显示提示
  isShowTip: {
    type: Boolean,
    default: true
  },
  // 文件业务类型
  bizType: {
      type: Number,
      default: 0,
  },
});

const emit = defineEmits();

const data = reactive({
    fileUrl: props.modelValue,
    // 文件上传方式：0-本地 1-阿里云oss
    fileUploadWay: cache.session.getJSON("appInfo") == null ? '0' : cache.session.getJSON("appInfo").config.fileUploadWay
});


watch(() => data.fileUrl, val => {
    emit("update:modelValue", val);
},{ deep: true, immediate: true });


</script>

<style scoped lang="scss">

</style>