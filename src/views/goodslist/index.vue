<template>
    <div class="goods-list-container base-page"
         :style="{
          '--top-nav-primary-color': variables[sideTheme + '-primary-color']
        }">

        <categories />

        <div class="goods-list">
            <blanktip :tip="'暂无图纸'" v-if="goodsList.length === 0" class="base-page"/>
            <div
                v-for="(item, index) in goodsList"
                :key="index"
                class="goods"
            >
                <RouterLink :to="{
                    name: 'goods',
                    query: {
                        id: item.id
                    }
                }">
                    <el-image :src="getRealUrl(item.imageUrl)" fit="cover" class="goods-img" lazy />
                    <div class="title">{{ item.name }}</div>
                    <div class="view-num">浏览量:{{ item.viewNum }}</div>
                </RouterLink>
            </div>
        </div>


        <div  class="pagination-wrapper">
            <pagination
                v-show="total > 0"
                :total="total"
                :background="false"
                v-model:page="queryParams.pageNum"
                v-model:limit="queryParams.pageSize"
                @pagination="getList"
            />
        </div>

    </div>

</template>

<script setup>
import Categories from '../categories/index.vue'
import Blanktip from '../blanktip/index.vue'
import { RouterLink } from 'vue-router'
import variables from '@/assets/styles/variables.module.scss'
import useAppStore from '@/store/modules/app'
import useSettingsStore from '@/store/modules/settings'
import { listBlueprints } from "@/api/blueprints/blueprints"
import { getRealUrl } from "@/utils/ruoyi"


const baseURL = import.meta.env.VITE_APP_BASE_API;
const route = useRoute();
const router = useRouter();
const appStore = useAppStore()
const settingsStore = useSettingsStore()

const sideTheme = computed(() => settingsStore.sideTheme);
const theme = computed(() => settingsStore.theme);


const total = ref(0);

// 使用 reactive 创建响应式对象
const data = reactive({
    // 记录当前被点击的菜单项索引
    activeIndex: 1,
    queryParams: {
        pageNum: 1,
        pageSize: 20,
        // 上架状态：0-已下架 1-已上架
        listingStatus: 1
    },
    // 商品数据集合
    goodsList: [
        // { name: "图纸1111111111111111111111111111111111111", imageUrl: "https://img0.baidu.com/it/u=2112151896,760347716&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=800" },
        // { name: "图纸1", imageUrl: "https://img0.baidu.com/it/u=2112151896,760347716&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=800" },
        // { name: "图纸1", imageUrl: "https://img0.baidu.com/it/u=2112151896,760347716&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=800" },
        // { name: "图纸1", imageUrl: "https://img0.baidu.com/it/u=2112151896,760347716&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=800" },
        // { name: "图纸1", imageUrl: "https://img0.baidu.com/it/u=2112151896,760347716&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=800" },
        // { name: "图纸1", imageUrl: "https://img0.baidu.com/it/u=2112151896,760347716&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=800" },
        // { name: "图纸1", imageUrl: "https://img0.baidu.com/it/u=2112151896,760347716&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=800" },
        // { name: "图纸1", imageUrl: "https://img0.baidu.com/it/u=2112151896,760347716&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=800" }
    ]
});

const { queryParams, goodsList } = toRefs(data);


/** 查询图纸列表 */
function getList() {
    listBlueprints(queryParams.value).then(response => {
        goodsList.value = response.rows;
        total.value = response.total;
    });
}


// 监听图纸分类选择状态改变
watch(() => appStore.selectedCategory, val => {
    // 重置查询参数
    data.queryParams =  {
        pageNum: 1,
        pageSize: 20,
        // 上架状态：0-已下架 1-已上架
        listingStatus: 1
    };
    Object.keys(val).forEach(key => {
        queryParams.value[key] = val[key];
    });
    getList()
},{ deep: true, immediate: true });

</script>
<style lang='scss' scoped>

.goods-list-container {
    padding-top: 15px;
    margin: 0 auto;
    font-size: 14px;
    overflow: hidden;
    min-height: calc(100vh - 250px);

    .goods-list {
        margin-bottom: 80px;
        overflow: hidden;

        .goods {
            float: left;
            display: inline-block;
            width: 225px;
            height: 230px;
            text-align: center;
            margin: 7px 7px;
            background-color: white;

            &:hover {
                cursor: pointer;
                transform: scale(1.03) translateY(-1px); /* 放大并向上移动 */
                box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3); /* 添加阴影效果 */
            }

            .title {
                height: 40px;
                padding-left: 10px;
                padding-right: 10px;
            }

            .view-num {
                font-size: 12px;
                color: #979b9e;
                text-align: right;
                padding-right: 10px;
            }
        }

        .goods-img {
            width: 200px;
            height: 150px;
            margin-top: 10px;
        }
    }

    .pagination-wrapper {
        float: right;
        width: 1200px;
        position: absolute;
        bottom: 0px;
        //margin-bottom: 100px;
        background-color: #F5F5F5;
    }
}
</style>
