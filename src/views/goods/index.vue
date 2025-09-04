<template>
    <div class="goods-container base-page"
         :style="{
          '--goods-primary-color': variables[sideTheme + '-primary-color'],
          '--goods-primary-color-opacity': variables[sideTheme + '-primary-color'] + 'dd'
        }">

        <thumbs-swiper
            class="thumbs-swiper"
            :imageList="data.goodsDetail.previewImageUrlList"
            :baseUrl="baseURL"
            :activeBorderColor="variables[sideTheme + '-primary-color']"
        />

        <div class="goods-right-container">
            <div class="title">{{ data.goodsDetail.name }}</div>
            <div class="price"><span class="unit">￥</span>{{ data.goodsDetail.price }}</div>
            <div class="info">
                <div class="page-view">浏览量：{{ data.goodsDetail.viewNum }}</div>
                <div class="collect-num">收藏数：{{ data.goodsDetail.collectNum }}</div>
                <div class="upload-person">上传人：{{ data.goodsDetail.createBy }}</div>
                <div class="upload-time">上传时间：{{ data.goodsDetail.createTime == null ? '' : data.goodsDetail.createTime.slice(0,10) }}</div>
            </div>
            <div class="toolbar">
                <div class="watch" v-if="data.goodsDetail.isBuy">
                    <el-button class="watch-btn" @click="data.showPreview = true;">查看</el-button>
                    <file-preview
                        :src="data.goodsDetail.fileUrl"
                        v-if="data.showPreview"
                        :close="() => {
                            data.showPreview=false;
                        }"
                    />
                </div>
                <div class="download" v-if="data.goodsDetail.isBuy">
<!--                    <el-button class="download-btn">-->
<!--                        <a :href="data.goodsDetail.fileUrl">-->
<!--                            <el-button class="download-btn"/>-->
<!--                        </a>-->
<!--                    </el-button>-->
                    <a :href="data.goodsDetail.fileUrl">
                        <el-button class="download-btn">下载</el-button>
                    </a>
                </div>
                <div class="goBuy" v-if="!data.goodsDetail.isBuy">
                    <el-button class="go-buy-btn" @click="goBuy">购买</el-button>
                </div>
                <div class="collect">
                    <el-button class="collect-btn" @click="doCollect">
                        <svg
                            v-if="!data.goodsDetail.collected"
                            xmlns="http://www.w3.org/2000/svg"
                            class="collect-svg"
                            viewBox="0 0 1024 1024"
                            width="20"
                            height="20"
                        >
                            <path d="M335.008 916.629333c-35.914667 22.314667-82.88 10.773333-104.693333-25.557333a77.333333 77.333333 0 0 1-8.96-57.429333l46.485333-198.24a13.141333 13.141333 0 0 0-4.021333-12.864l-152.16-132.586667c-31.605333-27.52-35.253333-75.648-8.234667-107.733333a75.68 75.68 0 0 1 51.733333-26.752L354.848 339.2c4.352-0.362667 8.245333-3.232 10.026667-7.594667l76.938666-188.170666c16.032-39.2 60.618667-57.92 99.52-41.461334a76.309333 76.309333 0 0 1 40.832 41.461334l76.938667 188.16c1.781333 4.373333 5.674667 7.253333 10.026667 7.605333l199.712 16.277333c41.877333 3.413333 72.885333 40.458667 69.568 82.517334a76.938667 76.938667 0 0 1-26.08 51.978666l-152.16 132.586667c-3.541333 3.082667-5.141333 8.074667-4.021334 12.853333l46.485334 198.24c9.621333 41.013333-15.36 82.336-56.138667 92.224a75.285333 75.285333 0 0 1-57.525333-9.237333l-170.976-106.24a11.296 11.296 0 0 0-12.010667 0l-170.986667 106.24zM551.786667 756.032l170.976 106.24c2.624 1.621333 5.717333 2.122667 8.650666 1.408 6.410667-1.557333 10.56-8.426667 8.928-15.424l-46.485333-198.24a77.141333 77.141333 0 0 1 24.277333-75.733333L870.293333 441.706667c2.485333-2.165333 4.053333-5.312 4.330667-8.746667 0.565333-7.136-4.490667-13.173333-10.976-13.696l-199.712-16.288a75.989333 75.989333 0 0 1-64.064-47.168l-76.938667-188.16a12.309333 12.309333 0 0 0-6.538666-6.741333c-5.898667-2.496-12.725333 0.373333-15.328 6.741333l-76.949334 188.16a75.989333 75.989333 0 0 1-64.064 47.168l-199.701333 16.288a11.68 11.68 0 0 0-7.978667 4.181333 13.226667 13.226667 0 0 0 1.333334 18.261334l152.16 132.586666a77.141333 77.141333 0 0 1 24.277333 75.733334l-46.485333 198.229333a13.333333 13.333333 0 0 0 1.514666 9.877333c3.488 5.792 10.581333 7.530667 16.064 4.128l170.986667-106.229333a75.296 75.296 0 0 1 79.562667 0z"  p-id="2525"></path>
                        </svg>
                        <svg
                            v-if="data.goodsDetail.collected"
                            t="1741390521081"
                            class="collect-svg-fill"
                            viewBox="0 0 1024 1024"
                            xmlns="http://www.w3.org/2000/svg"
                            p-id="2878"
                            width="20"
                            height="20"
                        >
                            <path d="M335.008 916.629333c-35.914667 22.314667-82.88 10.773333-104.693333-25.557333a77.333333 77.333333 0 0 1-8.96-57.429333l46.485333-198.24a13.141333 13.141333 0 0 0-4.021333-12.864l-152.16-132.586667c-31.605333-27.52-35.253333-75.648-8.234667-107.733333a75.68 75.68 0 0 1 51.733333-26.752L354.848 339.2c4.352-0.362667 8.245333-3.232 10.026667-7.594667l76.938666-188.170666c16.032-39.2 60.618667-57.92 99.52-41.461334a76.309333 76.309333 0 0 1 40.832 41.461334l76.938667 188.16c1.781333 4.373333 5.674667 7.253333 10.026667 7.605333l199.712 16.277333c41.877333 3.413333 72.885333 40.458667 69.568 82.517334a76.938667 76.938667 0 0 1-26.08 51.978666l-152.16 132.586667c-3.541333 3.082667-5.141333 8.074667-4.021334 12.853333l46.485334 198.24c9.621333 41.013333-15.36 82.336-56.138667 92.224a75.285333 75.285333 0 0 1-57.525333-9.237333l-170.976-106.24a11.296 11.296 0 0 0-12.010667 0l-170.986667 106.24z"  p-id="2879"></path>
                        </svg>
                        <span v-if="data.goodsDetail.collected">取消收藏</span>
                        <span v-if="!data.goodsDetail.collected">收藏</span>
                    </el-button>
                </div>
            </div>
        </div>

        <div class="goods-right-like-container">
            <div class="like-goods-label">猜你喜欢</div>
            <div
                class="like-goods"
                v-for="(item, index) in likeBluePrintss"
                :key="index"
                @click="toGoods(likeBluePrintss[index].id)"
            >
                <img class="like-goods-img" :src="getRealUrl(likeBluePrintss[index].imageUrl)"/>
                <div class="like-goods-title">{{ likeBluePrintss[index].name }}</div>

            </div>
        </div>



        <div class="goods-tab-container">

            <el-tabs v-model="activeTabName" class="goods-detail-tab" @tab-click="handleTabClick">
                <el-tab-pane label="参数信息" name="parameter-tab-item" class="detail-tab-item">
                    <el-descriptions
                        title="参数信息"
                        class="parameter-description"
                        direction="horizontal"
                        :column="2"
                        size="default"
                        border
                    >
                        <el-descriptions-item label="图纸编码">{{ data.goodsDetail.code }}</el-descriptions-item>
                        <el-descriptions-item label="主体造价">{{ data.goodsDetail.minConstructionCost }}-{{ data.goodsDetail.maxConstructionCost }}万元</el-descriptions-item>
                        <el-descriptions-item label="房型">
                            <dict-tag :options="house_type" :value="data.goodsDetail.houseType" />
                        </el-descriptions-item>
                        <el-descriptions-item label="室型">
                            <dict-tag :options="bay_type" :value="data.goodsDetail.bayType" />
                        </el-descriptions-item>
                        <el-descriptions-item label="风格">
                            <dict-tag :options="blueprints_style" :value="data.goodsDetail.style" />
                        </el-descriptions-item>
                        <el-descriptions-item label="可建尺寸">{{ data.goodsDetail.minBuildableSize }}-{{ data.goodsDetail.maxBuildableSize }}米</el-descriptions-item>
                        <el-descriptions-item label="开间尺寸">{{ data.goodsDetail.baySize }}米</el-descriptions-item>
                        <el-descriptions-item label="进深尺寸">{{ data.goodsDetail.depthSize }}米</el-descriptions-item>
                        <el-descriptions-item label="室内布局">{{data.goodsDetail.bedroomSize}}室{{data.goodsDetail.parlourSize}}厅{{data.goodsDetail.toiletSize == null ? 0 : data.goodsDetail.toiletSize}}卫</el-descriptions-item>
                        <el-descriptions-item label="其他信息">{{data.goodsDetail.introduction}}</el-descriptions-item>
                    </el-descriptions>


                </el-tab-pane>
                <el-tab-pane label="图文详情" name="detail-tab-item" class="detail-tab-item">
                    <div class="detail-img">
                        <h1 class="tab-title">图文详情</h1>
                        <img
                            v-for="(item, index) in data.goodsDetail.introductionImageUrlList"
                            :src="getRealUrl(item)"
                            class="detail-imag-item"
                        />
                    </div>
                </el-tab-pane>
                <el-tab-pane label="用户评价" name="evaluate-tab-item" class="detail-tab-item">
                    <evaluate :blueprintsId="data.goodsDetail.id" :obj="data.goodsDetail"/>
                </el-tab-pane>
            </el-tabs>
        </div>

        <el-dialog v-model="blueprintsScanCodeOrderVisible" width="350" class="blueprints-scan-code-dialog">
            <div>
                <div class="qr-tip">
                    优惠<span class="money"><span class="unit">￥</span>{{ discountAmount }}</span>，实付<span class="money"><span class="unit">￥</span>{{ actualAmount }}</span>
                    <br>
<!--                    <img src="@/assets/images/wxpay.png" width="16" class="icon"/>-->
<!--                    <img src="@/assets/images/alipay.png" width="16" class="icon"/>-->
<!--                    <span class="info">请使用微信/支付宝扫码支付</span>-->
                </div>
            </div>
            <div class="btn-div" v-if="!qrCodeVisible">
                <el-button class="confirm-btn" color="#ffda96" @click="buyGoods">确认购买</el-button>
            </div>

            <div v-if="qrCodeVisible" class="qr-info">
                <span class="info">请使用微信/支付宝扫码支付</span>
                <br><br>
                <qr-code :text="qrCodeLink" :width="160" />
            </div>


        </el-dialog>

        <el-dialog v-model="blueprintsSuccessVisible" width="400" class="success-dialog">
            <template #header="{ titleClass }">
                <div >
                    <h4  :class="titleClass"></h4>
                </div>
            </template>
            <div class="success-tip">
                <span >您已成功购买<span class="blueprints-name">{{ data.goodsDetail.name }}</span></span>
            </div>
        </el-dialog>
    </div>

</template>

<script setup>
import variables from '@/assets/styles/variables.module.scss'
import useAppStore from '@/store/modules/app'
import useSettingsStore from '@/store/modules/settings'
import { getBlueprints, queryLikeBlueprints, collectBlueprints, uncollectBlueprints, buyPre, buy } from "@/api/blueprints/blueprints"
import { getQrPayLink, queryQrOrderStatus } from "@/api/system/pay"
import  ThumbsSwiper from '@/components/ThumbsSwiper'
import  FilePreview from '@/components/FilePreview'
import Blanktip from "../blanktip/index.vue"
import Evaluate from "./evaluate.vue"
import { ElMessage } from 'element-plus'
import { getRealUrl } from "@/utils/ruoyi"
import Big from "big.js";

const { proxy } = getCurrentInstance();
const { house_type, bay_type, blueprints_style } = proxy.useDict('house_type', 'bay_type', 'blueprints_style');



const activeTabName = ref('parameter-tab-item')
const baseURL = import.meta.env.VITE_APP_BASE_API;
const route = useRoute();
const router = useRouter();
const appStore = useAppStore()
const settingsStore = useSettingsStore()

const sideTheme = computed(() => settingsStore.sideTheme);
const theme = computed(() => settingsStore.theme);
const { query } = toRefs(route);

// 使用 reactive 创建响应式对象
const data = reactive({
    // 显示文档预览
    showPreview: false,
    // 图纸购买弹窗是否显示
    blueprintsScanCodeOrderVisible: false,
    // 支付成功弹窗是否显示
    blueprintsSuccessVisible: false,
    // 支付二维码是否显示
    qrCodeVisible: false,
    // 商品详情
    goodsDetail: {
        previewImageUrlList: [
        ],
        introductionImageUrlList: [
        ],
        name: "ZSF1001款14.5米X10.6米一层别墅",
        // 是否收藏
        collected: false,
        watchTimes: 1000
    },
    likeBluePrintss: [],
    // 实付金额
    actualAmount: 0,
    // 优惠金额
    discountAmount: 0,
    // 支付二维码链接
    qrCodeLink: '',
    // 支付二维码链接id
    qrLinkId: '',
    // 二维码支付链接状态查询定时任务id
    intervalId: null
});
const { goodsDetail, likeBluePrintss, blueprintsScanCodeOrderVisible, actualAmount, discountAmount, qrCodeLink,
    qrLinkId, intervalId, blueprintsSuccessVisible, qrCodeVisible } = toRefs(data);



/**
 * 查询图纸详情
 */
function getGoodsDetail() {
    getBlueprints(query.value.id).then(response => {
        data.goodsDetail = response.data;
    });
}

/**
 * 点击tab按钮
 * @param tab
 * @param event
 */
function handleTabClick(tab, event) {

}

// 查询喜欢的分类
async function queryLikeBlueprintsList() {
    data.likeBluePrintss = await queryLikeBlueprints(2);
}

/**
 * 收藏或取消收藏
 */
function doCollect() {
    if (data.goodsDetail.collected) {
        uncollectBlueprints(query.value.id).then(response => {
            data.goodsDetail.collected = false;
            ElMessage({
                message: '取消收藏成功',
                type: 'success',
            });
        });
    } else {
        collectBlueprints(query.value.id).then(response => {
            data.goodsDetail.collected = true;
            ElMessage({
                message: '收藏成功',
                type: 'success',
            });
        });
    }
}

/**
 * 去图纸详情页
 * @param id
 */
function toGoods(id) {
    router.push({
        path: '/goods',
        query: {
            id: id
        }
    });
}

function goBuy() {
    buyPre(query.value.id).then(response => {
        actualAmount.value = response.data.actualAmount;
        discountAmount.value = response.data.discountAmount;
        blueprintsScanCodeOrderVisible.value = true;
        // 实付金额不为0，则生成二维码
        if (actualAmount.value != 0) {
            qrCodeVisible.value = true;
            queryQrPayLink();
        } else {
            qrCodeVisible.value = false;
        }
    });
}

/**
 * 点击立即购买
 */
function buyGoods() {
    buy(query.value.id).then(response => {
        // 重新查询商品信息
        getGoodsDetail();
        blueprintsScanCodeOrderVisible.value = false;
        blueprintsSuccessVisible.value = true;
    });
}

getGoodsDetail();


queryLikeBlueprintsList();

/**
 * 查询二维码链接
 */
function queryQrPayLink() {
    // 清除上次的定时任务
    if (intervalId.value != null) {
        clearInterval(intervalId.value);
    }
    let query = {
        goodsType: 1,
        blueprintsId: data.goodsDetail.id,
        goodsNum: 1
    };
    getQrPayLink(query).then(response => {
        qrCodeLink.value = response.data.qrLink;
        qrLinkId.value = response.data.qrLinkId;
        // 每隔5秒查询下支付链接状态
        intervalId.value = setInterval(() => {
            queryQrOrderStatus(qrLinkId.value).then(response => {
                // 支付二维码链接状态：0-支付中 1-已失效getList() 2-支付成功
                // 连接失效处理
                if (response.data == 1) {
                    // 清除定时任务
                    clearInterval(intervalId.value);
                    queryQrPayLink();
                }
                // 支付成功处理
                if (response.data == 2) {
                    // 清除定时任务
                    clearInterval(intervalId.value);
                    // 关闭弹窗
                    blueprintsScanCodeOrderVisible.value = false;
                    // 重新查询商品信息
                    getGoodsDetail();
                    // 提示购买成功
                    blueprintsSuccessVisible.value = true;
                }

            })
        }, 1000 * 15)
    })
}

// 监听路由参数的变化
watch(
    () => route.query.id,
    (newId) => {
        if (route.name === 'goods') {
            getGoodsDetail();
        }
    }
);


</script>
<style lang='scss' scoped>
:deep(.el-button) {
    &:active, &:focus, &:hover {
        color: var(--goods-primary-color);
        border-color: var(--goods-primary-color);
        background-color: white;
        outline: 0;
    }

}

.goods-container {
    margin: 0 auto;
    --el-color-primary: var(--goods-primary-color);

    .thumbs-swiper {
        float: left;
        height: 400px;
        margin-top: 20px;
    }

    .goods-right-container {
        float: left;
        width: 540px;
        margin-top: 20px;
        margin-left: 20px;
        background-color: white;
        height: 400px;
        padding: 20px 20px 20px 20px;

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

        .title {
            width: 100%;
            font-size: 20px;
            font-weight: bold;

            &:after {
                margin-top: 10px;
                margin-left: 10px;
                margin-right: 10px;
                display: block;
                content: "";
                height: 1px;
                background-size: 5px 1px;
                background-image: linear-gradient(90deg, #e7ebee 60%, #fff 0);
                background-repeat: repeat-x;
            }
        }

        .price {
            font-size: 28px;
            font-weight: 700;
            line-height: 28px;
            height: 28px;
            margin-top: 10px;
            color: rgb(255, 79, 0);


            .unit {
                font-size: 16px;
            }
        }

        .info {
            margin-bottom: 10px;
            font-size: 14px;
            height: 80px;

            .collect-num, .page-view, .upload-person, .upload-time {
                float: left;
                margin-top: 20px;
                margin-right: 70px;
            }

        }


        .toolbar {
            font-size: 16px;


            .watch, .collect, .goBuy, .download {
                margin-top: 20px;
                float: left;
            }

            .watch-btn, .go-buy-btn, .download-btn{
                width: 80px;
                height: 40px;
                background-color: var(--goods-primary-color);
                color: white;
                margin-right: 15px;

                &:hover {
                    background-color: var(--goods-primary-color-opacity);
                }

            }

            .collect-btn {
                width: 150px;
                height: 40px;
                color: var(--goods-primary-color);
                border-color: var(--goods-primary-color);

                .collect-svg {
                    fill: #1ab394;
                    margin-right: 10px;
                }

                .collect-svg-fill {
                    fill: #fc7384;
                    margin-right: 10px;
                }

                &:hover {
                    color: var(--goods-primary-color);
                    border-color: var(--goods-primary-color);
                }
            }
        }
    }

    .goods-right-like-container {
        float: left;
        width: 200px;
        height: 400px;
        margin-left: 20px;
        margin-top: 20px;
        background-color: white;
        text-align: center;

        .like-goods-label {
            font-size: 14px;
            color: red;
            font-weight: 700;
            text-align: center;
            height: 40px;
            line-height: 40px;
            border-bottom: 1px solid #e8e2e2;
            margin-bottom: 10px;
        }

        .like-goods {
            text-align: center;
            --like-goods--title-hover-color: black;

            &:hover {
                --like-goods--title-hover-color: var(--goods-primary-color);
                cursor: pointer;
                transform: scale(0.99) translateY(-1px); /* 放大并向上移动 */
            }

            .like-goods-img {
                margin-top: 10px;
                object-fit: contain;
                width: 168px;
                height: 126px;
            }

            .like-goods-title {
                color: var(--like-goods--title-hover-color);
                font-size: 14px;
            }
        }
    }

    .goods-tab-container {
        float: left;
        width: 960px;
        background-color: white;
        margin-top: 20px;


        .goods-detail-tab {

            :deep(.el-tabs__item) {
                padding: 10px 30px;
            }

            .detail-tab-item {
                margin-bottom: 20px;

                .tab-title {
                    font-size: 16px;
                    font-weight: 700;
                }

                .parameter-description {
                    width: 90%;
                    margin: 0 auto;
                }

                .detail-img {
                    width: 90%;
                    margin: 0 auto;

                    .detail-imag-item {
                        margin-top: 5px;
                        margin-bottom: 30px;
                        width: 100%;
                    }
                }
            }
        }
    }

    :deep(.blueprints-scan-code-dialog) {
        top: 150px;

        .qr-tip {
            text-align: center;

            .money {
                font-size: 28px;
                font-weight: 700;
                line-height: 28px;
                color: rgb(255, 79, 0);


                .unit {
                    font-size: 16px;
                }
            }
        }


        .btn-div {
            padding-bottom: 15px;

            .confirm-btn {
                display: block;
                margin: 20px auto;
                color: white;


                &:active, &:focus, &:hover {
                    color: white;
                    border-color: #f1c87c;
                    background-color: #f6d69a;
                    outline: 0;
                }
            }
        }

        .qr-info {
            text-align: center;
            padding-top: 10px;
            padding-bottom: 30px;
        }
    }

    :deep(.el-dialog__body) {
        padding: 0 0;
    }

    :deep(.success-dialog) {
        border-radius: 12px;
        top: 150px;

        .success-tip {
            font-size: 20px;
            color: black;
            text-align: center;
            padding-bottom: 30px;

            .blueprints-name {
                color: #814600;
            }

        }
    }


}
</style>
