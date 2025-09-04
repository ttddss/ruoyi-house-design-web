<template>
    <div class="my-member-container">
        <div class="vip-list">
            <div
                v-for="(item, index) in vipList"
                :key="index"
                class="vip-item"
                @click="goScanCode(item)"
            >
                <div class="vip-item-top">
                    <img :src="item.iconImageUrl" class="icon" width="50"/>
                    <span class="vip-status" :style="{color: item.userId == null ? '#888888' : 'var(--theme-primary-color)'}">{{ item.userId == null ? '未开通' : '已开通' }}</span>
                    <br>
                    <span class="vip-name">{{ item.name }}</span>
                    <br>
                    <span class="price">
                        <span class="unit">￥</span>{{ item.price }}
                    </span>
                    <span class="each-month" v-if="item.validDays >= 0">/月</span>
                </div>
<!--                <el-divider border-style="dotted" class="divider"/>-->
                <div class="vip-rights">
                    <div class="vip-rights-item">
                        <el-icon class="rights-icon" :size="16" :color="'#23c993'"><SuccessFilled /></el-icon>
                        <span v-if="item.discount > 0">所有图纸{{ item.discount }}折优惠</span>
                        <span v-if="item.discount <= 0">所有图纸免费</span>
                        <br>
                    </div>
                    <div class="vip-rights-item"  v-if="item.validDays < 0">
                        <el-icon class="rights-icon" :size="16" :color="'#23c993'"><SuccessFilled /></el-icon>
                        <span>永久可用</span>
                        <br>
                    </div>
                </div>
                <div class="vip-expire" v-if="item.userId != null && item.validDays >= 0">到期时间：{{ item.expireTime }}</div>
                <div class="vip-expire" v-if="item.userId != null && item.validDays < 0">永久可用</div>
            </div>
        </div>

        <el-dialog v-model="vipScanCodeOrderVisible" width="550" class="vip-scan-code-dialog">
            <div class="vip-info">
                <img :src="selectedVipInfo.iconImageUrl" class="icon" width="60"/>
                <span class="vip-name">{{ selectedVipInfo.name }}</span>

                <br>
                <span class="price">
                    <span class="unit">￥</span>{{ selectedVipInfo.price }}
                </span>
                <span class="each-month" v-if="selectedVipInfo.validDays >= 0">/月</span>
                <div class="vip-rights">
                    <div class="vip-rights-item">
                        <el-icon class="rights-icon" :size="16" :color="'#23c993'"><SuccessFilled /></el-icon>
                        <span v-if="selectedVipInfo.discount > 0">所有图纸{{ selectedVipInfo.discount }}折优惠</span>
                        <span v-if="selectedVipInfo.discount <= 0">所有图纸免费</span>
                        <br>
                    </div>
                    <div class="vip-rights-item"  v-if="selectedVipInfo.validDays < 0">
                        <el-icon class="rights-icon" :size="16" :color="'#23c993'"><SuccessFilled /></el-icon>
                        <span>永久可用</span>
                        <br>
                    </div>
                </div>

            </div>
            <div class="time-unit" v-if="selectedVipInfo.validDays >= 0">
                <div
                    v-for="(item, index) in timeUnits"
                    :key="index"
                    class="time-unit-item"
                    @click="clickTimeUnit(index)"
                    :class="{ 'activeTimeUnit': activeIndex == index }"
                >
                    {{ item.label }}
                </div>
            </div>
            <div>
                <qr-code class="qr-code" :text="qrCodeLink" :width="135"/>
                <div class="qr-tip">
                    支付
                    <span class="price">
                        <span class="unit">￥</span>{{ totalAmount }}
                    </span>
                    <br>
                    <img src="@/assets/images/wxpay.png" width="16" class="icon"/>
                    <img src="@/assets/images/alipay.png" width="16" class="icon"/>
                    <span class="info">请使用微信/支付宝扫码支付</span>

                </div>
            </div>
            <div class="bottom-fill"></div>
        </el-dialog>

        <el-dialog v-model="vipSuccessVisible" width="550" class="success-dialog">
            <template #header="{ titleClass }">
                <div >
                    <h4  :class="titleClass"></h4>
                </div>
            </template>
            <p class="success-tip">您已成功开通<span class="vip-name">{{ selectedVipInfo.name }}</span></p>
            <el-button @click="vipSuccessVisible = false" :dark="false" color="#ffda96" class="close-btn">立即体验</el-button>
        </el-dialog>

    </div>

</template>

<script setup>
import { listVip } from "@/api/member/vip";
import { getQrPayLink, queryQrOrderStatus } from "@/api/system/pay";
import QrCode from '@/components/QrCode'
import Big from 'big.js'
import {ElMessage} from "element-plus";

const vipList = ref([]);

const data = reactive({
    // 是否显示生成扫码页
    vipScanCodeOrderVisible: false,
    // 是否显示vip开通成功
    vipSuccessVisible: false,
    // 选中的vip购买的周期
    activeIndex: 0,
    // 购买周期
    timeUnits: [
        {
            label: '1个月',
            value: 1
        },
        {
            label: '3个月',
            value: 3
        },
        {
            label: '6个月',
            value: 6
        },
        {
            label: '1年',
            value: 12
        },
        {
            label: '2年',
            value: 24
        },
        {
            label: '3年',
            value:36
        }
    ],
    // 选中的vip信息
    selectedVipInfo: {},
    // 支付二维码链接
    qrCodeLink: '',
    // 支付二维码链接id
    qrLinkId: '',
    // 二维码支付链接状态查询定时任务id
    intervalId: null
});

const { vipScanCodeOrderVisible, vipSuccessVisible, activeIndex, timeUnits, selectedVipInfo, qrCodeLink, qrLinkId, intervalId } = toRefs(data);

/** 查询vip列表 */
function getList() {
    listVip().then(response => {
        vipList.value = response.data;
    });
}

/**
 * 去vip扫码下单页
 */
function goScanCode(vipInfo) {
    if (vipInfo.price == 0) {
        ElMessage.error("vip金额有误，不能为0元");
        return;
    }
    data.selectedVipInfo = vipInfo;
    data.vipScanCodeOrderVisible = true;
    data.activeIndex = 0;
    queryQrPayLink();
}

/**
 * 选择购买时间单位
 *
 * @param index 时间单位下标
 */
function clickTimeUnit(index) {
    activeIndex.value = index;
    queryQrPayLink();
}

/**
 * 查询二维码链接
 */
function queryQrPayLink() {
    // 清除上次的定时任务
    if (intervalId.value != null) {
        clearInterval(intervalId.value);
    }
    let query = {
        goodsType: 0,
        vipId: data.selectedVipInfo.id,
        goodsNum: timeUnits.value[activeIndex.value].value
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
                    vipScanCodeOrderVisible.value = false;
                    // 刷新vip列表
                    getList();
                    // 提示vip开通成功
                    vipSuccessVisible.value = true;
                }

            })
        }, 1000 * 15)
    })
}

const totalAmount = computed(() => {
    let vipInfo = selectedVipInfo.value;

    // 永久会员直接返回价格
    if (vipInfo.validDays < 0) {
        return vipInfo.price;
    }

    // 单价
    const priceBig = new Big(vipInfo.price || 0);
    // 数量
    const numBig = new Big(timeUnits.value[activeIndex.value].value || 0);

    // 总金额 = 单价 * 数量
    return priceBig.times(numBig).round(1).toNumber();
});

getList();

</script>
<style lang='scss' scoped>

.my-member-container {
    font-size: 14px;
    color: #888888;
    background-color: #F5F5F5;
    height: 800px;
    padding-left: 15px;

    .vip-item {
        float: left;
        width: 212px;
        height: 240px;
        text-align: left;
        margin: 5px 15px;
        background-color: white;
        position: relative;
        box-shadow: 0 1px 3px rgba(219,226,239,.5),0 1px 2px rgba(219,226,239,.5);  /* 添加阴影效果 */

        &:hover {
            cursor: pointer;
            transform: scale(1.03) translateY(-1px); /* 放大并向上移动 */
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3); /* 添加阴影效果 */
        }

        .vip-item-top {
            background: linear-gradient(90deg, #fff2d8, #ffda96);
        }

        .vip-status {
            color: #888888;
            display: inline-block;
            margin-top: 10px;
            margin-left: 10px;
            font-weight: bold;
        }

        .vip-name {
            display: inline-block;
            color: #814600;
            font-weight: bold;
            margin-left: 20px;
            margin-top: 15px;
            font-size: 24px;
        }

        .price {
            display: inline-block;
            font-size: 26px;
            font-weight: 700;
            margin-top: 10px;
            margin-left: 20px;
            margin-bottom: 10px;
            color: rgb(255, 79, 0);

            .unit {
                font-size: 14px;
            }
        }

        .each-month {
            color: black;
        }


        .icon {
            float: right;
            position: relative;
            top: 10px;
            right: 5px;
        }

        .vip-rights {
            padding-left: 10px;
            padding-top: 10px;
            height: 100px;
            background: linear-gradient(180deg, #fff5e2, #fff 100%);

            .rights-icon {
                position: relative;
                top: 3px;
            }
        }

        .vip-expire {
            font-size: 12px;
            position: absolute;
            bottom: 15px;
            right: 10px;
        }

    }

    :deep(.el-dialog__body){
        padding: 0px;
        border-bottom-left-radius: 12px;
        border-bottom-right-radius: 12px;
    }

    :deep(.el-dialog__header){
        background: linear-gradient(90deg, #fff2d8, #ffda96);
        margin: 0 0;
        border-top-left-radius: 12px;
        border-top-right-radius: 12px;
    }

    :deep(.success-dialog) {
        border-radius: 12px;
        top: 200px;

        .success-tip {
            font-size: 20px;
            color: black;

            .vip-name {
                color: #814600;
            }

        }
        .close-btn {
            color: white;
            margin-bottom: 20px;
            width: 150px;
            height: 50px;
            font-size: 20px;
        }

    }

    :deep(.vip-scan-code-dialog) {
        border-radius: 12px;

        .vip-info {
            text-align: left;
            padding-bottom: 20px;
            padding-left: 20px;
            color: #814600;
            background: linear-gradient(90deg, #fff2d8, #ffda96);

            .vip-name {
                display: inline-block;
                font-size: 30px;
                margin-bottom: 10px;
                margin-left: 20px;
                font-weight: 700;
            }

            .price {
                display: inline-block;
                font-size: 26px;
                font-weight: 700;
                margin-left: 2px;
                margin-bottom: 15px;
                color: rgb(255, 79, 0);

                .unit {
                    font-size: 14px;
                }
            }

            .vip-rights {
                margin-left: 2px;

                .vip-rights-item {
                    margin-bottom: 5px;

                    .rights-icon {
                        position: relative;
                        top: 3px;
                    }
                }


            }
        }


        .time-unit {
            overflow: hidden;
            display: flex;
            flex-wrap: wrap;
            justify-content: space-around;
            width: 550px;
            margin: 0 auto;
            background: linear-gradient(180deg, #fff5e2, #fff 15%);
            border-top-left-radius: 12px;
            border-top-right-radius: 12px;
            padding-top: 40px;

            .time-unit-item {
                width: 160px;
                height: 100px;
                border-radius: 10px;
                margin-bottom: 10px;
                line-height: 100px;
                font-size: 40px;
                cursor: pointer;
                color: #814600;

                background: #f9f9f9;
                border: 1px solid rgba(0, 0, 0, .03);


                box-shadow: 0 1px 3px rgba(219, 226, 239, .5), 0 1px 2px rgba(219, 226, 239, .5); /* 添加阴影效果 */

                &.activeTimeUnit {
                    background: linear-gradient(90deg, #fffaf1, #ffeccf);
                    border: 1px solid #f7b252;
                }


            }
        }

        .qr-code {
            display: inline-block;
        }

        .qr-tip {
            display: inline-block;
            text-align: left;
            font-size: 16px;
            margin-left: 10px;
            position: relative;
            bottom: 30px;

            .price {
                display: inline-block;
                font-size: 26px;
                font-weight: 700;
                margin-top: 10px;
                color: rgb(255, 79, 0);

                .unit {
                    font-size: 14px;
                }
            }

            .icon {
                margin-right: 5px;
            }

            .info {
                font-size: 14px;
            }
        }

        .bottom-fill {
            height: 50px;
            border-bottom-left-radius: 12px;
            border-bottom-right-radius: 12px;
        }
    }
}

</style>
