<template>
    <div class="top-nav-container base-page"
         :style="{
          '--top-nav-menu-color': variables[sideTheme + '-menu-color']
        }">
        <ul>
            <li
                class="top-nav-item first-menu-item"
                ref="firstMenuItem"
                @mouseenter="handleFirstMenuItemMouseEnter"
                @mouseleave="showSideCategory = false"
            >
                <a>全部图纸分类</a>
            </li>
            <li
                v-for="(item, index) in menuItems"
                :key="index"
                class="top-nav-item"
                :class="{ 'active': appStore.activeNavIndex === index,}"
                @click="setActive(index)"
            >
                <RouterLink :to="item.path" v-if="index != 2">{{ item.name }}</RouterLink>
                <a href="http://43.138.40.139:9096/" v-if="index == 2" target="_blank">{{ item.name }}</a>
            </li>
        </ul>
        <div
            class="side-categories"
            ref="sideCategories"
            :style="{
                width: sideCategoryWidth,
                display: showSideCategory ? 'block' : 'none'
            }"
            @mouseenter="showSideCategory = true"
            @mouseleave="showSideCategory = false"
        >
            <div
                v-for="(item, index) in categories"
                :key="item.code"
                class="category-level-one"
                @mouseenter="handleSideCategoryItemMouseEnter(index)"
                @mouseleave="showSideSubCategory = false"
            >
                <a>
                    {{ item.name }}
                    <div class="arrow-right"></div>
                </a>
            </div>
            <div
                class="side-sub-categories"
                @mouseenter="showSideSubCategory = true"
                @mouseleave="showSideSubCategory = false"
                 :style="{
                    display: showSideSubCategory ? 'block' : 'none'
                }"
            >
                <div
                    v-for="(item, index) in subCategoris"
                    :key="item.code"
                    class="side-sub-categories-item"
                >
                    <RouterLink
                        to="/goodslist"
                        @click="setCategory(selectCategoryCode, item.code)"
                    >
                        {{ item.name }}
                    </RouterLink>
                </div>
            </div>
        </div>
    </div>

</template>

<script setup>
import { RouterLink } from 'vue-router'
import { ref, onMounted, onUnmounted } from 'vue';
import variables from '@/assets/styles/variables.module.scss'
import useAppStore from '@/store/modules/app'
import useSettingsStore from '@/store/modules/settings'
import { getCategoryTree } from "@/api/blueprints/blueprints"
import { getAppInfo } from "@/api/system/common"
import cache from '@/plugins/cache'

const route = useRoute();
const appStore = useAppStore()
const settingsStore = useSettingsStore()

const sideTheme = computed(() => settingsStore.sideTheme);
const theme = computed(() => settingsStore.theme);

// 使用 reactive 创建响应式对象
const data = reactive({
    // 菜单项数据
    menuItems: [
        {
            name: "首页",
            path: "/goodslist"
        },
        {
            name: "热销榜单",
            path: "/hotGoods"
        },
        {
            name: "帮助中心",
            path: "/developing"
        }
    ],
    // 一级分类
    categories: [],
    // 二级分类
    subCategoris: [],
    // 选中的一级分类编码
    selectCategoryCode: "",
    showSideCategory: false,
    showSideSubCategory: false,
    sideCategoryWidth: "100px"
});

const { showSideCategory, showSideSubCategory,categories, subCategoris, menuItems, sideCategoryWidth, selectCategoryCode } = toRefs(data);

const firstMenuItem = ref(null);
const sideCategories = ref(null);
// 设置第二个 div 的宽度与第一个 div 一致
const setSideCategoriesWidth = () => {
    if (firstMenuItem.value && sideCategories.value) {
        data.sideCategoryWidth = `${firstMenuItem.value.offsetWidth}px`;
    }
};



// 全部图纸分类菜单项鼠标悬浮时触发
const handleFirstMenuItemMouseEnter = () => {
    data.showSideCategory = true;
    // 设置宽度
    setSideCategoriesWidth();
};

// 侧边图纸类别鼠标悬浮时触发
const handleSideCategoryItemMouseEnter = (index) => {
    data.showSideSubCategory = true
    data.subCategoris = data.categories[index].children;
    data.selectCategoryCode = data.categories[index].code;
};


// 设置当前激活的菜单项
function setActive(index) {
    if (index == 2) {
        return;
    }
    appStore.activeNavIndex = index;
};

/** 查询图纸列表列表 */
async function queryCategoryTree() {
    data.categories = await getCategoryTree();
}


// 设置选中的种类
function setCategory(category, val) {
    // 导航菜单项激活首页
    appStore.activeNavIndex = 0;
    // 设置查询图纸条件
    appStore.selectedCategory = {
        [category]:  appStore.selectedCategory = val
    };
}

queryCategoryTree();

onMounted(() => {
    getAppInfo().then(response => {
        cache.session.setJSON("appInfo", response.data);
    });
})

</script>
<style lang='scss' scoped>
@import "@/assets/styles/variables.module.scss";

.top-nav-container {
    margin: 0 auto;
    //width: 80%;
    font-size: 16px;

    .side-categories {
        position: absolute;
        top: 150px;
        z-index: 1;
        background-color: white;
        height: 300px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, .1);
        padding-top: 10px;

        .category-level-one {
            padding-left: 20px;
            height: 40px;
            line-height: 45px;
            font-size: 14px;

            &:hover {
                background-color: var(--theme-primary-color-opacity);
                cursor: pointer;
                color: var(--theme-primary-color);
            }
        }

        .side-sub-categories {
            position: absolute;
            top: 2px;
            right: -900px;
            width: 900px;
            height: 300px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, .1);
            background-color: white;



            .side-sub-categories-item {
                height: 40px;
                padding-left: 30px;
                padding-right: 10px;
                line-height: 40px;

                &:after {
                    margin-left: 10px;
                    margin-right: 10px;
                    display: block;
                    content: "";
                    height: 1px;
                    background-size: 5px 1px;
                    background-image: linear-gradient(90deg, #e7ebee 60%, #fff 0);
                    background-repeat: repeat-x;
                }

                &:hover {
                    cursor: pointer;
                    color: var(--theme-primary-color);
                }
            }
        }
    }
    ul{
        padding-left: 0px;
        margin: 0 0 0 0 ;
        .top-nav-item{
            float: left;
            display: block;
            height: 45px;
            a{
                //padding: 12px 20px;
                padding-left: 40px;
                padding-right: 40px;
                text-align: center;
                height: 45px;
                line-height: 45px;
                display: block;
                color: var(--top-nav-menu-color);
                &:not(.first-menu-item a) {
                    font-weight: 700;
                }
                &:not(.first-menu-item a):hover  {
                    color: var(--theme-primary-color);
                }
            }
        }
        .first-menu-item {
            background-color: var(--theme-primary-color);
            a {
                color: white;
            }

        }
        .active{
            a{
                color: var(--theme-primary-color);
            }
        }
    }

    .arrow-right{
        float: right;
        display: inline-block;
        position: relative;
        top: 18px;
        right: 20px;
        width: 6px;
        height: 6px;
        transform: rotate(45deg);
        border-right: 1px solid #0D0703;
        border-top: 1px solid #0D0703;
    }
}
</style>
