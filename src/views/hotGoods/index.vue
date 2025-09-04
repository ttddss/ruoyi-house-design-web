<template>
    <div class="hot-goods-container base-page"
         :style="{
          '--top-nav-primary-color': variables[sideTheme + '-primary-color']
        }">

        <categories />

        <div class="hot-goods">
            <blanktip :tip="'暂无热销图纸'" v-if="goodsList.length === 0" class="base-page"/>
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
                    <div class="rank">
                        <svg v-if="index <= 2" class="icon" viewBox="0 0 1024 1024"  xmlns="http://www.w3.org/2000/svg" width="50" height="50">
                            <path d="M853.312 733.504H170.688L56.896 346.688l215.488 113.728L512 176l232.512 284.416 222.592-113.728z" :fill="getRankColor(index)" p-id="1519"></path>
                            <path d="M514.816 127.616m-48.384 0a48.384 48.384 0 1 0 96.768 0 48.384 48.384 0 1 0-96.768 0Z" :fill="getRankColor(index)" p-id="1520"></path>
                            <path d="M987.008 315.392m-36.992 0a36.992 36.992 0 1 0 73.984 0 36.992 36.992 0 1 0-73.984 0Z" :fill="getRankColor(index)" p-id="1521"></path>
                            <path d="M36.992 315.392m-36.992 0a36.992 36.992 0 1 0 73.984 0 36.992 36.992 0 1 0-73.984 0Z" :fill="getRankColor(index)" p-id="1522"></path>
                            <path d="M172.8 755.2h684.8v70.4H172.8z" :fill="getRankColor(index)" p-id="1523"></path>
                        </svg>
                        {{ index + 1 }}
                    </div>
                    <div class="img">
                        <el-image :src="getRealUrl(item.imageUrl)" fit="cover" class="goods-img" lazy />
                    </div>
                    <div class="title">{{ item.name }}</div>
                    <div class="view-num">总销量{{ item.saleNum }}</div>
                </RouterLink>
            </div>
        </div>

    </div>

</template>

<script setup>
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
    queryParams: {
        pageNum: 1,
        pageSize: 10,
        // 上架状态：0-已下架 1-已上架
        listingStatus: 1,
        // 排序方式: 0-综合 1-价格升序 2-价格降序 3-销量升序 4-销量降序
        orderWay: 4
    },
    // 商品数据集合
    goodsList: [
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

function getRankColor(index) {
    if (index == 0) {
        return '#FFD700';
    }
    if (index == 1) {
        return '#BCC6CC';
    }
    if (index == 2) {
        return '#CD7F32';
    }
}

getList();

</script>
<style lang='scss' scoped>

.hot-goods-container {
    padding-top: 15px;
    margin: 0 auto;
    font-size: 14px;
    overflow: hidden;
    min-height: calc(100vh - 250px);

    .hot-goods {
        margin-bottom: 80px;
        overflow: hidden;

        .goods {
            float: left;
            display: inline-block;
            width: 100%;
            height: 180px;
            text-align: center;
            margin: 7px 7px;
            background-color: white;

            &:hover {
                cursor: pointer;
                transform: scale(1.01) translateY(-1px); /* 放大并向上移动 */
                box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3); /* 添加阴影效果 */
            }

            .rank, .title, .img, .view-num {
                float: left;
                width: 250px;
                height: 150px;
                line-height: 150px;
                font-size: 20px;
            }

            .rank {

                .icon {
                    position: relative;
                    top: 15px;
                    left: -10px;
                }
            }

            .title {
                height: 40px;
                padding-left: 10px;
                padding-right: 10px;
            }

            .view-num {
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


}
</style>
