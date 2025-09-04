<template>
    <div class="top-header-container base-page">
        <ul class="top-header-left">
            <li @click="toGoodsList">首页</li>
        </ul>
        <ul class="top-header-right">
            <li>{{state.user == null ? '游客' : state.user.nickName}}您好，欢迎来到图纸网!</li>
            <li class="gray-line">|</li>
            <li @click="toPersonCenter">个人中心</li>
            <li class="gray-line">|</li>
            <li><a href="http://43.138.40.139:9096/" target="_blank">帮助中心</a></li>
            <li class="gray-line">|</li>
            <li @click="appStore.feedbackDialogVisible = true">意见反馈</li>
            <li class="gray-line">|</li>
            <li @click="logout" v-if="state.user != null">退出登录</li>
            <li @click="login" v-if="state.user == null">登录</li>
        </ul>
    </div>
</template>

<script setup>
import variables from '@/assets/styles/variables.module.scss'
import useAppStore from '@/store/modules/app'
import useSettingsStore from '@/store/modules/settings'
import usePermissionStore from '@/store/modules/permission'
import useUserStore from '@/store/modules/user'
import { getUserProfileV2 } from "@/api/system/user";
import {ElMessageBox} from "element-plus";

const route = useRoute();
const router = useRouter();
const appStore = useAppStore()
const userStore = useUserStore()
const settingsStore = useSettingsStore()
const permissionStore = usePermissionStore()

const sideTheme = computed(() => settingsStore.sideTheme);
const theme = computed(() => settingsStore.theme);
const state = reactive({
    user: {},
    roleGroup: {},
    postGroup: {}
});

/**
 * 去个人中心
 */
function toPersonCenter() {
    router.push({ path: '/personalCenter'});
}

function toGoodsList() {
    router.push({ path: '/goodslist'});
}

function getUser() {
    getUserProfileV2().then(response => {
        state.user = response.data;
        state.roleGroup = response.roleGroup;
        state.postGroup = response.postGroup;
    });
};

function logout() {
    userStore.logOut().then(() => {
        // location.href = '/index';
        router.push("/login")
    })
}

function login() {
    router.push("/login")
}

getUser();

</script>
<style scoped>

.top-header-container {
    font-size: 12px;
    color: #999999;
    /*width: $base-page-width !important;*/
    margin: 0 auto;

    .top-header-left {
        float: left;
        padding: 0 0 0 0;
        margin: 0 0 0 0;
        line-height: 30px;

        li {
            display: block;
            float: left;
            cursor: pointer;

            &:hover {
                color: var(--theme-primary-color);
            }
        }
    }

    .top-header-right {
        float: right;
        padding: 0 0 0 0;
        margin: 0 0 0 0;
        line-height: 30px;

        li {
            display: block;
            float: left;
            cursor: pointer;

            &:not(.gray-line):hover {
                color: var(--theme-primary-color);
            }
        }
    }

    .gray-line {
        margin-left: 6px;
        margin-right: 6px;
        font-weight: 700;
        color: #d3d1d1;
    }
}

</style>