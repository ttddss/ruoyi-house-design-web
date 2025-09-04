<template>
    <div class="elevator-container">
        <div class="elevator-wrapper">
            <a class="elevator-item" @mouseover="data.hoverIndex = 1" @mouseout="data.hoverIndex = 0" @click="toPersonCenter">
                <div>
                    <svg class="elevator-img" width="20" height="20" :fill="data.hoverIndex === 1 ? 'white' : 'black'"  viewBox="0 0 1024 1024">
                        <path d="M528.944 504.728c-4.369-4.398-10.405-7.157-17.073-7.157-124.228 0-225.317-100.773-225.317-224.656 0-123.882 101.09-224.684 225.317-224.684s225.288 100.802 225.288 224.684c0 66.425-29.26 129.085-80.28 171.941-10.117 8.508-11.44 23.598-2.874 33.716 8.508 10.06 23.656 11.41 33.83 2.874 61.884-51.939 97.353-127.964 97.353-208.53C785.188 122.617 662.6 0.344 511.871 0.344c-150.729 0-273.318 122.273-273.318 272.57 0 108.19 63.695 201.604 155.557 245.58C176.67 571.442 14.616 766.808 14.616 999.684c0 13.222 10.75 23.943 24.029 23.943 13.25 0 24-10.72 24-23.943 0-247.017 201.518-447.931 449.226-447.931 247.679 0 449.225 200.914 449.225 447.931 0 13.222 10.721 23.943 24 23.943 13.28 0 24-10.72 24-23.943 0-267.655-213.905-485.9-480.152-494.955z" p-id="1475"></path>
                    </svg>
                    <br>
                    <span class="elevator-text" :style="{color: data.hoverIndex === 1 ? 'white' : 'black'}">我的</span>
                </div>
            </a>
            <a class="elevator-item"
               @mouseenter="data.hoverIndex = 2;data.customerServiceDialogVisible = true;"
               @mouseleave="data.hoverIndex = 0;data.customerServiceDialogVisible = false;"
            >
                <div>
                    <svg class="elevator-img" width="20" height="20"  :fill="data.hoverIndex === 2 ? 'white' : 'black'" viewBox="0 0 1024 1024" >
                        <path d="M927.616 465.6C923.328 236.704 745.888 51.808 528 51.808h-32c-217.888 0-395.328 184.896-399.616 413.76C58.112 487.744 32 528.672 32 576v64c0 70.592 57.408 128 128 128s128-57.408 128-128v-64a128.064 128.064 0 0 0-126.784-127.872C173.728 262.688 318.912 115.808 496 115.808h32c177.12 0 322.272 146.88 334.784 332.32A128.064 128.064 0 0 0 736 576v64c0 57.792 38.72 106.176 91.392 122.016a337.504 337.504 0 0 1-191.936 124.48A79.712 79.712 0 0 0 560 832a80 80 0 1 0 0 160 79.68 79.68 0 0 0 67.872-38.112 402.432 402.432 0 0 0 278.24-193.6C955.968 742.816 992 695.776 992 640v-64c0-47.328-26.112-88.256-64.384-110.4zM224 576v64c0 35.296-28.704 64-64 64s-64-28.704-64-64v-64c0-35.296 28.704-64 64-64s64 28.704 64 64z m704 64c0 34.304-27.2 62.176-61.12 63.712l-2.496-1.184c-0.224 0.512-0.576 0.928-0.8 1.408A64 64 0 0 1 800 640v-64c0-35.296 28.704-64 64-64s64 28.704 64 64v64z" p-id="2627"></path>
                    </svg>
                    <br>
                    <span class="elevator-text" :style="{color: data.hoverIndex === 2 ? 'white' : 'black'}">客服</span>
                </div>
                <div
                    v-if="data.customerServiceDialogVisible"
                    class="customer-service"
                    @mouseenter="data.customerServiceDialogVisible = true"
                    @mouseleave="data.customerServiceDialogVisible = false"
                >
                    <el-row class="row">
                        <el-col :span="8" class="left-col">客服电话：</el-col>
                        <el-col :span="16" class="right-col">{{ appInfo.config.customerServicePhone }}</el-col>
                    </el-row>
                    <el-row class="row">
                        <el-col :span="8" class="left-col">客服微信：</el-col>
                        <el-col :span="16" class="right-col">{{ appInfo.config.customerServiceWx }}</el-col>
                    </el-row>
                    <el-row class="row">
                        <el-col :span="8" class="left-col">客服qq：</el-col>
                        <el-col :span="16" class="right-col">{{ appInfo.config.customerServiceQq }}</el-col>
                    </el-row>
                    <el-row class="row">
                        <el-col :span="8" class="left-col">工作时间：</el-col>
                        <el-col :span="16" class="right-col">{{ appInfo.config.customerServiceWorkTime }}</el-col>
                    </el-row>
                </div>
            </a>
            <a class="elevator-item" @mouseover="data.hoverIndex = 3" @mouseout="data.hoverIndex = 0" @click="appStore.feedbackDialogVisible = true">
                <div>
                    <svg class="elevator-img" width="20" height="20" :fill="data.hoverIndex === 3 ? 'white' : 'black'" viewBox="0 0 1024 1024" >
                        <path d="M800.037628 960.010751 223.962372 960.010751c-52.980346 0-95.983874-43.003528-95.983874-95.983874l0-639.892491c0-52.980346 43.003528-95.983874 95.983874-95.983874l447.924744 0c17.717453 0 31.994625 14.277171 31.994625 31.994625s-14.277171 31.994625-31.994625 31.994625L223.962372 192.139761c-17.545439 0-31.994625 14.449185-31.994625 31.994625l0 639.892491c0 17.717453 14.449185 31.994625 31.994625 31.994625l575.903242 0c17.717453 0 31.994625-14.277171 31.994625-31.994625L831.860239 351.94087c0-17.717453 14.277171-31.994625 31.994625-31.994625 17.717453 0 31.994625 14.277171 31.994625 31.994625l0 511.913993C896.021502 916.835209 852.84596 960.010751 800.037628 960.010751z"  p-id="3630"></path><path d="M612.026205 447.924744c-8.256677 0-16.341341-3.096254-22.705863-9.460776-12.55703-12.55703-12.55703-32.682681 0-45.239711L907.374433 75.34218c12.55703-12.55703 32.682681-12.55703 45.239711 0s12.55703 32.682681 0 45.239711L634.560054 438.635982C628.367546 444.82849 620.110868 447.924744 612.026205 447.924744z"  p-id="3631"></path><path d="M479.919368 447.924744 287.951621 447.924744c-17.717453 0-31.994625-14.277171-31.994625-31.994625s14.277171-31.994625 31.994625-31.994625L479.919368 383.935495c17.717453 0 31.994625 14.277171 31.994625 31.994625C511.913993 433.647573 497.636822 447.924744 479.919368 447.924744z"  p-id="3632"></path><path d="M672.05913 639.892491 287.951621 639.892491c-17.717453 0-31.994625-14.277171-31.994625-31.994625s14.277171-31.994625 31.994625-31.994625l383.935495 0c17.717453 0 31.994625 14.277171 31.994625 31.994625S689.604569 639.892491 672.05913 639.892491z"  p-id="3633"></path>
                    </svg>
                    <br>
                    <span class="elevator-text" :style="{color: data.hoverIndex === 3 ? 'white' : 'black'}">反馈</span>
                </div>
            </a>
            <a class="elevator-item" @mouseover="data.hoverIndex = 4"  @mouseout="data.hoverIndex = 0" @click="toTop">
                <div>
                    <svg class="elevator-img" width="20" height="20" :fill="data.hoverIndex === 4 ? 'white' : 'black'" viewBox="0 0 1024 1024" >
                        <path d="M30.332842 0.346901l963.333292 0 0 74.102718-963.333292 0 0-74.102718Z" p-id="4767"></path><path d="M564.392254 162.53684 512 110.143563 459.606723 162.53684 459.606723 162.53684 119.017674 503.125889 171.409928 555.519166 474.948129 251.980965 474.948129 1023.653099 549.050848 1023.653099 549.050848 251.980965 852.589049 555.519166 904.982326 503.125889 564.392254 162.53684Z" p-id="4768"></path>
                    </svg>
                    <br>
                    <span class="elevator-text" :style="{color: data.hoverIndex === 4 ? 'white' : 'black'}">回顶部</span>
                </div>
            </a>
        </div>

    </div>

</template>

<script setup>
import useAppStore from '@/store/modules/app'
import useSettingsStore from '@/store/modules/settings'
import cache from '@/plugins/cache';

const route = useRoute();
const router = useRouter();
const appStore = useAppStore()
const settingsStore = useSettingsStore()

const { proxy } = getCurrentInstance();
const sideTheme = computed(() => settingsStore.sideTheme);
const theme = computed(() => settingsStore.theme);
const appInfo = cache.session.getJSON("appInfo") == null ? {config:{}} : cache.session.getJSON("appInfo");

const data = reactive({
    // 鼠标悬浮下标
    hoverIndex: 0,
    // 是否显示客服对话框
    customerServiceDialogVisible: false
});

/**
 * 去页面顶部
 */
function toTop() {
    window.scrollTo({
        top: 0,
        // 平滑滚动
        behavior: 'smooth',
    });
}

/**
 * 去个人中心
 */
function toPersonCenter() {
    router.push({ path: '/personalCenter'});
}


</script>
<style lang='scss' scoped>
@import "@/assets/styles/variables.module.scss";


.elevator-container {
    position: fixed;
    bottom: 100px;
    right: 0px;

    .elevator-wrapper {
        font-size: 14px;
        width: 60px;
        height: 300px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        text-align: center;
        box-shadow: 0 2px 4px rgba(0, 0, 0, .1);
        border-radius: 10px;

        .elevator-item {
            flex: 1;
            display: flex;
            justify-content: space-around;
            align-items: center;
            background-color: white;
            transition: background-color 0.5s ease;

            .elevator-img {
            }

            .elevator-text {
            }

            &:hover {
                background-color: var(--theme-primary-color);

            }

            &:first-child {
                border-top-left-radius: 10px;
            }

            &:last-child {
                border-bottom-left-radius: 10px;
            }
        }
    }

    .customer-service {
        width: 250px;
        height: 150px;
        background-color: white;
        font-size: 14px;
        color: #666666;
        position: absolute;
        bottom: 5%;
        right: 100%;
        border-radius: 10px;
        box-shadow: 0 0 15px rgba(0, 0, 0, 0.2);
        padding-top: 10px;


        .left-col {
            text-align: right;
            font-weight: 700;
        }

        .right-col {
            text-align: left;
        }

        .row {
            padding: 7px 10px;
        }
    }

}
</style>
