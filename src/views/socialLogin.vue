<template>
  <div></div>
</template>
 
<script setup>
import { ElLoading } from 'element-plus'
import useUserStore from "@/store/modules/user";

const router = useRouter();
const route = useRoute();
const userStore = useUserStore();
onMounted(() => {
    let loadingInstance = ElLoading.service({
        lock: true,
        text: "正在验证第三方应用账户数据，请稍候",
        spinner: "el-icon-loading",
        background: "rgba(0, 0, 0, 0.7)",
    })
    // 第三方登录回调参数
    userStore.SocialLogin({
        code: route.query.code,
        state: route.query.state,
        source: route.query.source
    }).then(() => {
        loadingInstance.close();
        router.push({ path: "/" })
    }).catch((r) => {
        console.error(r)
        loadingInstance.close();
    })
});

</script>

<style rel="stylesheet/scss" lang="scss">
</style>