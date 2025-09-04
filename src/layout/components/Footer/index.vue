<template>
    <div class="footer-container base-page"
         :style="{
          '--footer-primary-color': variables[sideTheme + '-primary-color']
        }">
        <div class="footer-list">
            <span>关于我们</span>
            <span class="gray-line">|</span>
            <span>联系我们</span>
            <span class="gray-line">|</span>
            <span>联系客服</span>
            <span class="gray-line">|</span>
            <span>合作招商</span>
            <span class="gray-line">|</span>
            <span>隐私政策</span>
        </div>
        <div class="copyright">
            <span>Copyright © 2025 by Tds</span>
        </div>
    </div>

</template>

<script setup>
import variables from '@/assets/styles/variables.module.scss'
import useAppStore from '@/store/modules/app'
import useSettingsStore from '@/store/modules/settings'
import usePermissionStore from '@/store/modules/permission'

const route = useRoute();
const appStore = useAppStore()
const settingsStore = useSettingsStore()

const sideTheme = computed(() => settingsStore.sideTheme);
const theme = computed(() => settingsStore.theme);





</script>
<style lang='scss' scoped>
@import "@/assets/styles/variables.module.scss";

.footer-container {
    font-size: 12px;
    color: #999999;
    //width: 80%;
    margin: 0 auto;
    padding-top: 15px;

    .footer-list {
        padding: 0 0 0 0;
        margin: 0 auto;
        line-height: 30px;
        text-align: center;

        span {
            display: inline-block;

            &:not(.gray-line):hover {
                color: var(--footer-primary-color);
            }
        }
    }


    .gray-line {
        margin-left: 6px;
        margin-right: 6px;
        font-weight: 700;
        color: #d3d1d1;
    }
    .copyright {
        text-align: center;
    }
}
</style>
