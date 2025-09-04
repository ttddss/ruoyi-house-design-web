<template>
    <div class="top-categories-container base-page">
        <ul>
            <li
                v-for="(item, index) in data.categories"
                :key="item.code"
                class="top-category-item"
            >
                <ul>
                    <li class="categoryItem">{{ item.name }}</li>
                    <li
                        v-for="(subItem, subIndex) in item.children"
                        class="categorySubItem"
                        :class="{ 'active': data.categories[index].activeChildrenIndex === subIndex }"
                        @click="setActive(index, subIndex)"
                        :key="subItem.code"
                    >
                      <a>{{ subItem.name }}</a>
                    </li>
                </ul>
            </li>
            <li class="top-category-item orderWay">
                <ul>
                    <li class="categoryItem">排序方式</li>
                    <li class="categorySubItem">
                        <a :class="{ 'active': data.orderWay === 0 }" @click="setActiveOrderWay(0)">综合</a>
                    </li>
                    <li class="categorySubItem">
                        <a @click="setActiveOrderWay(data.orderWay === 1 ? 2 : 1)">
                            <span :class="{ 'active': data.orderWay === 1 || data.orderWay === 2}">价格</span>
                            <span class="arrow-up" :class="{ 'active': data.orderWay === 1 }">&uarr;</span>
                            <span class="arrow-down"  :class="{ 'active': data.orderWay === 2 }">&darr;</span>
                        </a>
                    </li>
                    <li class="categorySubItem">
                        <a @click="setActiveOrderWay(data.orderWay === 3 ? 4 : 3)">
                            <span :class="{ 'active': data.orderWay === 3 || data.orderWay === 4}">销量</span>
                            <span class="arrow-up"  :class="{ 'active': data.orderWay === 3 }">&uarr;</span>
                            <span class="arrow-down"  :class="{ 'active': data.orderWay === 4 }">&darr;</span>
                        </a>
                    </li>
                </ul>
            </li>
        </ul>
    </div>

</template>

<script setup>
import variables from '@/assets/styles/variables.module.scss'
import useAppStore from '@/store/modules/app'
import useSettingsStore from '@/store/modules/settings'
import { getCategoryTree } from "@/api/blueprints/blueprints";


const route = useRoute();
const appStore = useAppStore()
const settingsStore = useSettingsStore()

const sideTheme = computed(() => settingsStore.sideTheme);
const theme = computed(() => settingsStore.theme);

// 使用 reactive 创建响应式对象
const data = reactive({
    // 记录当前被点击的菜单项索引
    activeIndex: null,
    // 排序方式: 0-综合 1-价格升序 2-价格降序 3-销量升序 4-销量降序
    orderWay: 0,
    // 分类数据
    categories: [
        // {
        //     code: "houseType",
        //     name: "房型",
        //     children: [{code: "", name: "全部"}, {code: "0", name: "一层别墅"}, {code: "1", name: "二层别墅"}, {code: "2", name: "三层别墅"}, {code: "3", name: "双拼别墅"}],
        //     activeChildrenIndex: 0
        // }, {
        //     code: "bayType",
        //     name: "室型",
        //     children: [{code: "", name: "全部"}, {code: "0", name: "一开间"}, {code: "1", name: "二开间"}, {code: "2", name: "三开间"}, {code: "3", name: "四开间"}, {code: "4", name: "五开间"}, {code: "5", name: "五开间以上"}],
        //     activeChildrenIndex: 0
        // }, {
        //     code: "blueprintsStyle",
        //     name: "风格",
        //     children: [{code: "", name: "全部"}, {code: "0", name: "复古"}, {code: "1", name: "现代"}, {code: "2", name: "抽象"}],
        //     activeChildrenIndex: 0
        // }
    ]
});

// 设置当前激活的类别
function setActive(index, subIndex) {
    data.categories[index].activeChildrenIndex = subIndex;
    setCategory(data.categories[index].code, data.categories[index].children[subIndex].code);
};

function setActiveOrderWay(orderWay) {
    data.orderWay  = orderWay;
    setCategory('orderWay', orderWay);
}

// 设置选中的种类
function setCategory(category, val) {
    appStore.selectedCategory[category] = val;
}

// 刷新选中状态
function refreshSelected(selectedCategory) {
    // 先重置所有的分类的选中状态
    data.categories.forEach(item => item.activeChildrenIndex = 0);
    data.orderWay = 0;

    // 将需要选中的分类激活
    Object.keys(selectedCategory).forEach(key => {
        // 排序分类单独处理
        if (key === 'orderWay') {
            data.orderWay = selectedCategory[key];
            return;
        }
        let categoryItem = data.categories.find(item => item.code == key);
        if (categoryItem) {
            let subItemIndex = categoryItem.children.findIndex(subItem => subItem.code === selectedCategory[key]);
            if (subItemIndex != -1) {
                categoryItem.activeChildrenIndex = subItemIndex;
            }
        }
    });
}


// 监听图纸分类选择状态改变(侧边栏也可以选择分类，这里主要监听侧边栏点击图纸分类的改变)
watch(() => appStore.selectedCategory, async val => {
    data.categories = await getCategoryTree();
    refreshSelected(val);

},{ deep: true, immediate: true });

</script>
<style lang='scss' scoped>
@import "@/assets/styles/variables.module.scss";

.top-categories-container {
    margin: 0 auto;
    //width: 80%;
    font-size: 14px;
    background-color: white;

    ul{
        padding-left: 0px;
        margin: 0 0 0 0 ;
        .top-category-item {
            display: block;
            height: 45px;

            &:not(.orderWay):after {
                margin-left: 10px;
                margin-right: 10px;
                display: block;
                content: "";
                height: 1px;
                background-size: 5px 1px;
                background-image: linear-gradient(90deg, #e7ebee 60%, #fff 0);
                background-repeat: repeat-x;
            }

            .categoryItem {
                color: #979b9e;
            }
            .categorySubItem {
                &:hover {
                    cursor: pointer;
                    color: var(--theme-primary-color);
                }
            }
            .categoryItem, .categorySubItem{
                //padding: 6px 14px;
                padding-left: 10px;
                padding-right: 10px;
                text-align: center;
                height: 45px;
                line-height: 45px;
                display: inline-block;

                .arrow-up, .arrow-down {
                    color: #979b9e;

                    &.active {
                        color: var(--theme-primary-color);
                    }
                }
            }
        }
    }

    .active {
        color: var(--theme-primary-color);
    }
}
</style>
