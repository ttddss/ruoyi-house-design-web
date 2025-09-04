<template>
    <div class="top-search-container">
        <el-input
            placeholder="请输入要搜索内容"
            class="search-input"
            v-model="data.searchText"
            :style="
            {
                '--top-nav-primary-color': variables[sideTheme + '-primary-color']
            }"
        >
            <template #append>
                <RouterLink to="/goodslist">
                    <el-button class="search-btn" @click="setSearchName">搜索</el-button>
                </RouterLink>
            </template>
        </el-input>

    </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import variables from '@/assets/styles/variables.module.scss'
import useAppStore from '@/store/modules/app'
import useSettingsStore from '@/store/modules/settings'

const route = useRoute();
const appStore = useAppStore()
const settingsStore = useSettingsStore()

const sideTheme = computed(() => settingsStore.sideTheme);

// 设置搜索的图纸名称
function setSearchName() {
    // 导航菜单项激活首页
    appStore.activeNavIndex = 0;
    // 设置查询图纸条件
    appStore.selectedCategory = {
        name: data.searchText
    };
}

// 使用 reactive 创建响应式对象
const data = reactive({
    // 搜索内容
    searchText: null
});

</script>
<style lang="scss" scoped>

.top-search-container {
    .search-input{
        height: 40px;
        margin-top: 20px;
    }
    :deep(.el-input__wrapper) {
        border-top-left-radiusradius: 5px;
        border-bottom-left-radiusradius: 5px;
        box-shadow:0 0 0 1px var(--top-nav-primary-color) inset;
    }
    :deep(.el-input-group__append){
        background-color: var(--top-nav-primary-color);
    }
    .search-btn{
        width: 90px;
        color: white;
    }

}

</style>