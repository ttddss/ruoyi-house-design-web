<template>
  <div :class="classObj" class="app-wrapper" :style="{ '--current-color': theme }">
      <el-container
          :style="{
          '--theme-primary-color': variables[sideTheme + '-primary-color'],
          '--theme-primary-color-opacity': variables[sideTheme + '-primary-color'] + '33',
          '--theme-primary-color-opacity-dd': variables[sideTheme + '-primary-color'] + 'dd'
        }"
      >
          <el-header>
              <div class="top-header">
                  <!--        顶部小导航栏          -->
                  <top-header />
              </div>

              <!--      顶部logo和搜索栏        -->
              <div class="top-logo-search">
                  <el-row style="height: 75px;">
                      <el-col :sm="10" :xs="10">
                          <div class="logo">
                              <el-image  :src="logo" style="margin-top: 10px;margin-bottom: 10px;margin-left: 20px;"/>
                          </div>
                      </el-col>
                      <el-col :sm="4" :xs="4"/>
                      <el-col :sm="10" :xs="10">
                          <top-search/>
                      </el-col>

                  </el-row>
              </div>

              <!--     顶部导航栏         -->
              <div class="top-nav" >
                  <top-nav/>
              </div>

              <div :style="{
                  '--top-nav-primary-color': variables[sideTheme + '-primary-color']
              }" class="nav-underline"></div>

          </el-header>
          <el-main>
              <!--      主体内容栏        -->
              <app-main />
          </el-main>

          <el-footer>
              <!--      底部展示栏        -->
              <bottom-footer/>
          </el-footer>

          <!--     右侧导航栏     -->
          <elevator/>

          <!--     反馈弹框     -->
          <feedback/>
      </el-container>


  </div>
</template>

<script setup>
import { useWindowSize } from '@vueuse/core'
import TopNav from './components/TopNav/index.vue'
import TopHeader from './components/Header/index.vue'
import BottomFooter from './components/Footer/index.vue'
import TopSearch from './components/TopSearch/index.vue'
import Elevator from './components/Elevator/index.vue'
import Feedback from './components/Feedback/index.vue'
import { AppMain } from './components'
import logo from '@/assets/logo/logo.png'
import useAppStore from '@/store/modules/app'
import useSettingsStore from '@/store/modules/settings'
import variables from '@/assets/styles/variables.module.scss'


const settingsStore = useSettingsStore()
const theme = computed(() => settingsStore.theme);
const sideTheme = computed(() => settingsStore.sideTheme);
const sidebar = computed(() => useAppStore().sidebar);
const device = computed(() => useAppStore().device);
const needTagsView = computed(() => settingsStore.tagsView);
const fixedHeader = computed(() => settingsStore.fixedHeader);
const router = useRouter();

const classObj = computed(() => ({
  hideSidebar: !sidebar.value.opened,
  openSidebar: sidebar.value.opened,
  withoutAnimation: sidebar.value.withoutAnimation,
  mobile: device.value === 'mobile'
}))

const { width, height } = useWindowSize();
const WIDTH = 992; // refer to Bootstrap's responsive design

watchEffect(() => {
  if (device.value === 'mobile' && sidebar.value.opened) {
    useAppStore().closeSideBar({ withoutAnimation: false })
  }
  if (width.value - 1 < WIDTH) {
    useAppStore().toggleDevice('mobile')
    useAppStore().closeSideBar({ withoutAnimation: true })
  } else {
    useAppStore().toggleDevice('desktop')
  }
})

function handleClickOutside() {
  useAppStore().closeSideBar({ withoutAnimation: false })
}

const settingRef = ref(null);
function setLayout() {
  settingRef.value.openSetting();
}

</script>

<style lang="scss" scoped>
  @import "@/assets/styles/mixin.scss";
  @import "@/assets/styles/variables.module.scss";

.app-wrapper {
  @include clearfix;
  position: relative;
  height: 100%;
  //width: 80%;
  width: 100%;
  margin: 0 auto;

  &.mobile.openSidebar {
    position: fixed;
    top: 0;
  }
}

.drawer-bg {
  background: #000;
  opacity: 0.3;
  width: 100%;
  top: 0;
  height: 100%;
  position: absolute;
  z-index: 999;
}

.fixed-header {
  position: fixed;
  top: 0;
  right: 0;
  z-index: 9;
  width: calc(100% - #{$base-sidebar-width});
  transition: width 0.28s;
}

.hideSidebar .fixed-header {
  width: calc(100% - 54px);
}

.sidebarHide .fixed-header {
  width: 100%;
}

.mobile .fixed-header {
  width: 100%;
}

.el-main{
  width: 100%;
  margin: 0 auto;
  padding: 0 0 0 0;
}

.el-header{
  //height: 30px;
  //  height: auto;
  //width: 100%;
  //background-color: #e3e4e5;
  //color: #999999;
  padding: 0 0 0 0;
  height: 151px;
}

.top-header {
  height: 30px;
  //height: auto;
  width: 100%;
  background-color: #e3e4e5;
  color: #999999;
}

.el-footer{
  background-color: #eaeaea;
  width: 100%;
  height: 150px;
}

.logo{
  width: 80%;
}

.top-nav{
  background-color: var(--el-menu-bg-color);
  height: 45px;
  box-shadow: 0 0 1px 1px #efebeb;
}


.top-logo-search{
    width: $base-page-width !important;
    margin: 0 auto;
}

.nav-underline {
  width: 100%;
  height: 1px;
  background-color: var(--top-nav-primary-color);
}




</style>