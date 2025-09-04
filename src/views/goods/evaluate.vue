<template>
    <div class="evaluate-container">
        <div class="evaluate-top">
            <span class="positive-rating-label">好评度</span><br>
            <span class="positive-rating" v-if="evaluateStatics.totalNum != 0">{{ evaluateStatics.goodNum * 100 /evaluateStatics.totalNum }}<span>%</span></span>
        </div>
        <div class="evaluate-filter">
            <el-row>
                <el-col :sm="20" :xs="20">
                    <ul>
                        <li @click="setActive(0)" :class="{'is-active':isActive(0)}">全部评价({{ evaluateStatics.totalNum }})</li>
                        <li @click="setActive(1)" :class="{'is-active':isActive(1)}">好评({{ evaluateStatics.goodNum }})</li>
                        <li @click="setActive(2)" :class="{'is-active':isActive(2)}">中评({{ evaluateStatics.normalNum }})</li>
                        <li @click="setActive(3)" :class="{'is-active':isActive(3)}">差评({{ evaluateStatics.badNum }})</li>
                    </ul>
                </el-col>
                <el-col :sm="4" :xs="4">
                    <el-dropdown class="sort">
                        <a href="#">默认排序<el-icon class="el-icon--right"><arrow-down /></el-icon></a>
                        <template #dropdown>
                            <el-dropdown-menu>
                                <el-dropdown-item class="sort-item">默认排序</el-dropdown-item>
                                <el-dropdown-item class="sort-item">时间排序</el-dropdown-item>
                            </el-dropdown-menu>
                        </template>
                    </el-dropdown>
                </el-col>
            </el-row>
        </div>

        <div class="evaluate-list">
            <div
                class="evaluate-item"
                v-for="(item, index) in evaluateList"
                :key="index"
            >
                <div class="user-info">
                    <img class="user-img" :src="getRealUrl(item.avatar)"/>
                    {{ item.nickName }}
                </div>
                <div class="content">
                    <div class="score">
                        <el-rate
                            v-model="item.score"
                            disabled
                            :texts="['很差', '差', '一般', '好', '非常好']"
                            show-text
                        />
                    </div>
                    <p>
                       {{ item.content }}
                    </p>
                    <div class="evaluate-img">
                        <image-preview :src="item.imageUrl" :width="48" :height="45"/>
                    </div>
                    <div class="evaluate-message">
                        <span class="name">{{ item.blueprintsName }}</span>
                        <span class="time">{{ item.createTime }}</span>
                    </div>
                </div>
            </div>
        </div>

        <pagination
            v-show="total > 0"
            :total="total"
            :background="false"
            v-model:page="queryParams.pageNum"
            v-model:limit="queryParams.pageSize"
            @pagination="evaluateList"
            class="paination"
        />
    </div>

</template>

<script setup>
import variables from '@/assets/styles/variables.module.scss'
import useAppStore from '@/store/modules/app'
import useSettingsStore from '@/store/modules/settings'
import { ArrowDown } from '@element-plus/icons-vue'
import { listEvaluate, getEvaluateStatics } from "@/api/system/evaluate"
import { getRealUrl } from "@/utils/ruoyi"

const props = defineProps({
    blueprintsId: {
        type: Number,
        default: null
    } ,
    // 图片地址前缀
    obj: {
        type: Object,
        default: null
    }
});

const { proxy } = getCurrentInstance();
const baseURL = import.meta.env.VITE_APP_BASE_API;
const route = useRoute();
const router = useRouter();
const appStore = useAppStore()
const settingsStore = useSettingsStore()

const sideTheme = computed(() => settingsStore.sideTheme);
const theme = computed(() => settingsStore.theme);
const { query } = toRefs(route);

const total = ref(0);

// 使用 reactive 创建响应式对象
const data = reactive({
    // 激活的查询下标
    activeIndex: 0,
    queryParams: {
        pageNum: 1,
        pageSize: 5,
        blueprintsId: props.blueprintsId
    },
    blueprintsId: null,
    // 商品数据集合
    evaluateList: [

    ],
    // 评价统计
    evaluateStatics: {
        totalNum: 0,
        goodNum: 0,
        badNum: 0,
        normalNum: 0
    }
});

const { queryParams, evaluateList, activeIndex, evaluateStatics } = toRefs(data);

function setActive(index) {
    activeIndex.value = index;
    if (index == 0) {
        data.queryParams.minScore = null;
        data.queryParams.maxScore = null;
    }
    // 好评
    if (index == 1) {
        data.queryParams.minScore = 4;
        data.queryParams.maxScore = 5;
    }
    // 中评
    if (index == 2) {
        data.queryParams.minScore = 3;
        data.queryParams.maxScore = 3;
    }
    // 差评
    if (index == 3) {
        data.queryParams.minScore = 0;
        data.queryParams.maxScore = 2;
    }
    getList();
}

function isActive(index) {
    return activeIndex.value == index;
}

function getList() {
    if (props.blueprintsId == null) {
        return;
    }
    listEvaluate(queryParams.value).then(response => {
        evaluateList.value = response.rows;
        total.value = response.total;
    });
}

function statics() {
    if (props.blueprintsId == null) {
        return;
    }
    getEvaluateStatics(props.blueprintsId).then(response => {
        evaluateStatics.value = response.data;
    });
}

// 监听props参数改变
watch(() => props.blueprintsId, val => {
    data.queryParams.blueprintsId = val;
    getList();
    statics();
},{ deep: true, immediate: true });

</script>
<style lang='scss' scoped>

.evaluate-container {
    margin: 0 auto;

    .evaluate-top {
        margin-left: 40px;
        margin-top: 15px;
        margin-bottom: 25px;

        .positive-rating-label {
            font-size: 12px;
            color: #666;
        }

        .positive-rating {
            font-size: 45px;
            color: #e4393c;

            span {
                font-size: 23px;
            }
        }
    }

    .evaluate-filter {
        font-size: 12px;
        color: #666;
        width: 98%;
        margin: 0 auto;
        height: 30px;
        border: 1px solid #f5f5f5;
        background-color: #fafafa;

        ul {
            padding: 0 0;
            margin: 0 0;

            li {
                display: inline-block;
                padding: 5px 10px;
                cursor: pointer;
            }

            .is-active {
                color: #e4393c;
            }
        }

        .sort {
            font-size: 12px;
            color: #666;
            line-height: 30px;
            float: right;
            margin-right: 30px;

            .sort-item {
                font-size: 12px;
                color: #666;
            }
        }
    }

    .evaluate-list {

        .evaluate-item {
            margin: 15px 15px;
            padding-bottom: 15px;
            border-bottom: 1px solid #ddd;
            overflow: hidden;

            .user-info {
                float: left;
                font-size: 12px;
                color: #666;
                width: 140px;
                height: 25px;
                display: flex;
                align-items: center;
                justify-content: center;

                .user-img {
                    width: 30px;
                    object-fit: contain;
                    margin-right: 5px;
                }

            }

            .content {
                float: left;
                font-size: 14px;
                color: #333;
                width: 780px;

                .evaluate-message {
                    color: #999;
                    font-size: 12px;
                    margin-top: 15px;

                    .name {
                        margin-right: 50px;
                    }

                    .time {
                        position: absolute;
                        right: 70px;
                    }
                }
            }
        }
    }
}
</style>
