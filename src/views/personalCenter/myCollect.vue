<template>
    <div class="my-collect-container ">
        <div>
            <blanktip :tip="'您还未收藏过，快去收藏喜欢的图纸吧'" v-if="goodsList.length === 0"/>
            <div
                v-for="(item, index) in goodsList"
                :key="index"
                class="goods"
            >
                <el-row>
                    <el-col :sm="4" :xs="4" class="goods-img-col">
                        <el-image :src="getRealUrl(item.imageUrl)" fit="cover" class="goods-img" lazy />
                    </el-col>
                    <el-col :sm="4" :xs="4">
                        <span class="title">{{ item.name }}</span>
                        <br>
                        <span class="price">
                            <span class="unit">￥</span>{{ item.price }}
                        </span>
                        <br>
                        <span class="view-num">浏览量:{{ item.viewNum }}</span>
                    </el-col>
                    <el-col :sm="8" :xs="8"></el-col>
                    <el-col :sm="8" :xs="8" class="goods-btn-col">
                        <el-button @click="router.push({ name: 'goods', query: { id: item.id } })" class="watch-btn">查看</el-button>
                        <el-button class="cancel-collect-btn" @click="cancelCollect(item.id, item.name)">取消收藏</el-button>
                    </el-col>
                </el-row>

                <el-divider border-style="dotted"/>
            </div>
        </div>
        <div style="clear: both"></div>

        <pagination
            v-show="total > 0"
            :total="total"
            :background="false"
            v-model:page="queryParams.pageNum"
            v-model:limit="queryParams.pageSize"
            @pagination="getList"
            class="paination"
        />
    </div>

</template>

<script setup>
import Blanktip from '../blanktip/index.vue'
import useAppStore from '@/store/modules/app'
import useSettingsStore from '@/store/modules/settings'
import { myCollect, uncollectBlueprints } from "@/api/blueprints/blueprints"
import { ElMessage, ElMessageBox } from 'element-plus'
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
        pageSize: 10,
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

/**
 * 收藏或取消收藏
 */
function cancelCollect(id, name) {
    ElMessageBox.confirm(`<b>${name}</b> 确认取消收藏么`, '系统提示'
        , { dangerouslyUseHTMLString: true, confirmButtonText: '确认', cancelButtonText: '取消', type: 'warning' })
    .then(() => {
        uncollectBlueprints(id).then(response => {
            ElMessage({
                message: '取消收藏成功',
                type: 'success',
            });
            getList();
        });
    });

}

/** 查询我的收藏图纸列表 */
function getList() {
    myCollect(queryParams.value).then(response => {
        goodsList.value = response.rows;
        total.value = response.total;
    });
}

getList();


</script>
<style lang='scss' scoped>

.my-collect-container {
    margin: 10px auto;
    font-size: 14px;
    color: #888888;
    text-align: left;
    background-color: white;
    //height: 1500px;
    padding-left: 20px;
    padding-right: 20px;

    .title {
        display: inline-block;
        color: #000000;
        margin-top: 3px;
        font-size: 16px;
    }

    .price {
        display: inline-block;
        font-size: 16px;
        font-weight: 700;
        padding-top: 10px;
        color: rgb(255, 79, 0);


        .unit {
          font-size: 14px;
        }
    }

    .view-num {
        display: inline-block;
        padding-top: 5px;
        font-size: 12px;
        color: #979b9e;
    }

    .goods-img-col {
        text-align: right;
        padding-right: 15px;

        .goods-img {
          width: 100px;
          height: 75px;
        }
    }

    .goods-btn-col {
        display: flex;
        justify-content: center;
        align-items: center;

        .watch-btn {
          width: 80px;
          height: 40px;
          background-color: var(--theme-primary-color);
          color: white;
          margin-right: 15px;

          &:hover {
            background-color: var(--theme-primary-color-opacity-dd);
          }
        }

        .cancel-collect-btn {
          width: 100px;
          height: 40px;
          color: var(--theme-primary-color);
          border-color: var(--theme-primary-color);

          &:hover {
            color: var(--theme-primary-color);
            border-color: var(--theme-primary-color);
          }
        }
    }

    .pagination {
        margin-bottom: 100px;
        background-color: #F5F5F5;
    }
}



</style>
