<template>
    <div class="person-center-container base-page">
        <div class="person-center-tab">
            <div class="avatar">
                <el-avatar :size="80" :src="userStore.avatar" />
                <!--                <user-avatar/>-->
                <br><br>
                <span>tds</span>
            </div>
            <el-divider class="divider" />
            <a
                class="person-center-tab-item"
                :class="{'active': isActive(0)}"
                @click="setActive(0)"
            >
                个人资料
            </a>
            <a
                class="person-center-tab-item"
                :class="{'active': isActive(1)}"
                @click="setActive(1)"
            >
                我的收藏
            </a>
            <a
                class="person-center-tab-item"
                :class="{'active': isActive(2)}"
                @click="setActive(2)"
            >
                我的购买
            </a>
            <a
                class="person-center-tab-item"
                :class="{'active': isActive(3)}"
                @click="setActive(3)"
            >
                会员中心
            </a>
        </div>
        <div class="person-center-content">
            <my-info v-if="data.activeTabIndex === 0"/>
            <my-collect v-if="data.activeTabIndex === 1"/>
            <my-goods v-if="data.activeTabIndex === 2"/>
            <my-member v-if="data.activeTabIndex === 3"/>
        </div>

    </div>

</template>

<script setup>
import useUserStore from '@/store/modules/user'
import MyInfo from "./myInfo.vue";
import MyCollect from "./myCollect.vue";
import MyGoods from "./myGoods.vue";
import MyMember from "./myMember.vue";

const userStore = useUserStore()
const route = useRoute();

const data = reactive({
   activeTabIndex: 0
});


function isActive(index) {
    return data.activeTabIndex == index;
}

function setActive(index) {
    data.activeTabIndex = index;
}

</script>
<style lang='scss' scoped>

.person-center-container {
    margin: 10px auto;
    font-size: 14px;
    color: #888888;
    text-align: center;
    align-content: center;
    padding-top: 10px;
    //height: 700px;
    //overflow: hidden;

    .person-center-tab {
        float: left;
        width: 180px;
        //min-height: calc(80vh - 50px);
        height: 700px;
        background-color: white;
        margin-right: 15px;
        padding-top: 15px;
        font-weight: 500;

        .active {
            color: var(--theme-primary-color);
        }

        .avatar {
            font-size: 16px;
            color: #575252;
        }

        .divider {
            margin-top: 10px;
            margin-bottom: 2px;
        }

        .person-center-tab-item {
            display: block;
            height: 50px;
            line-height: 50px;
            text-align: left;
            text-indent: 20px;

            &:hover {
                color: var(--theme-primary-color);
                background-color: var(--theme-primary-color-opacity);
                border-left: 2px solid var(--theme-primary-color);
                cursor: pointer;
            }
        }

    }

    .person-center-content {
        float: left;
        width: 1005px;
        min-height: 700px;
        background-color: white;
        margin-bottom: 10px;
    }
}



</style>
