<template>
    <div class="my-goods-container ">
        <div>
            <blanktip :tip="'您还未购买过，快去购买喜欢的图纸吧'" v-if="goodsList.length === 0"/>
            <div
                v-for="(item, index) in goodsList"
                :key="index"
                class="goods"
            >
                <el-row>
                    <el-col :sm="8" :xs="8">
                        <span class="title">{{ item.subject }}</span>
                        <br>
                        <span class="price">
                            <span class="unit">￥</span>{{ item.actualAmount }}
                        </span>
                        <br>
                        订单号：{{ item.orderNo }}
                        <br>
                        <span class="view-num">购买日期:{{ item.createTime }}</span>
                    </el-col>
                    <el-col :sm="8" :xs="8"></el-col>
                    <el-col :sm="8" :xs="8" class="goods-btn-col" v-if="item.goodsType == 1">
                        <el-button @click="router.push({ name: 'goods', query: { id: item.blueprintsId } })" class="watch-btn">查看</el-button>
                        <el-button @click="showEvaluate(item.orderNo, item.blueprintsId, item.subject)" class="evaluate-btn" v-if="item.evaluateNum == 0 && item.goodsType == 1">评价</el-button>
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

        <el-dialog title="图纸评价"  width="500px" append-to-body  v-model="evaluateVisible">
            <el-form ref="evaluateRef" :model="evaluateForm" :rules="evaluateRules" label-width="80px">
                <el-form-item label="图纸名称" prop="blueprintsName">
                    {{ evaluateForm.blueprintsName }}
                </el-form-item>
                <el-form-item label="评分" prop="score">
                    <el-rate
                        v-model="evaluateForm.score"
                        :texts="['很差', '差', '一般', '好', '非常好']"
                        show-text
                    />
                </el-form-item>
                <el-form-item label="评价图片" prop="imageUrl">
                    <image-upload v-model="evaluateForm.imageUrl" :limit="3" :bizType="5"/>
                </el-form-item>
                <el-form-item label="评价晒单" prop="content">
                    <el-input v-model="evaluateForm.content" type="textarea" placeholder="请输入内容" :rows="5"/>
                </el-form-item>
                <el-form-item>
                    <el-checkbox v-model="evaluateForm.anonymous" label="匿名评价" size="large" true-label="1" false-label="0"/>
                </el-form-item>
            </el-form>
            <template #footer>
                <div class="dialog-footer">
                    <el-button type="primary" @click="submitEvaluateForm">发 布</el-button>
                    <el-button @click="cancelEvaluate">取 消</el-button>
                </div>
            </template>
        </el-dialog>
    </div>

</template>

<script setup>
import Blanktip from '../blanktip/index.vue'
import useAppStore from '@/store/modules/app'
import useSettingsStore from '@/store/modules/settings'
import { myOrder } from "@/api/order/order"
import { addEvaluate } from "@/api/system/evaluate"

const { proxy } = getCurrentInstance();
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
    // 是否显示评价弹框
    evaluateVisible: false,
    evaluateForm: {},
    // 评价表单验证规则
    evaluateRules: {
        content: [
            // { required: true, message: "评价内容不能为空", trigger: "blur" }
        ],
    },
    queryParams: {
        pageNum: 1,
        pageSize: 5,
        // 上架状态：0-已下架 1-已上架
        listingStatus: 1
    },
    // 商品数据集合
    goodsList: [
    ]
});

const { queryParams, goodsList, evaluateVisible, evaluateRules, evaluateForm } = toRefs(data);

function showEvaluate(orderNo, blueprintsId, blueprintsName) {
    evaluateVisible.value = true;
    evaluateForm.value.orderNo = orderNo;
    evaluateForm.value.blueprintsId = blueprintsId;
    evaluateForm.value.blueprintsName = blueprintsName;
}

/**
 * 提交评价
 */
function submitEvaluateForm() {
    proxy.$refs["evaluateRef"].validate(valid => {
        if (valid) {
            addEvaluate(evaluateForm.value).then(response => {
                proxy.$modal.msgSuccess("发布成功");
                evaluateVisible.value = false;
                evaluateForm.value = {};
                getList();
            });
        }
    });
}

function cancelEvaluate() {
    evaluateVisible.value = false;
    evaluateForm.value = {};
}


/** 查询我的购买列表 */
function getList() {
    myOrder(queryParams.value).then(response => {
        goodsList.value = response.rows;
        total.value = response.total;
    });
}

getList();


</script>
<style lang='scss' scoped>

.my-goods-container {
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

        .watch-btn, .evaluate-btn {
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
