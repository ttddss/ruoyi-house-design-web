<template>
    <!--
         swiper的api见：https://www.swiper.com.cn/api/effects/193.html
         和vue有点不同。参考着使用vue
     -->
    <div class="swiper-container"
        :style="{
            '--swiper-primary-color': props.activeBorderColor
         }"
    >
        <div class="top-swiper">
            <el-image
                    :src="getRealUrl(data.images[activeImageIndex])"
                    fit="contain"
                    class="top-swiper-img"
                    :preview-src-list="[getRealUrl(data.images[activeImageIndex])]"
                    lazy
            />
        </div>
        <div class="bottom-swiper">
            <div class="swiper-prev" @click="goToPrevSlide">
                <img class="swiper-prev-img" src="@/assets/images/arrow-left-bold.png"/>
            </div>

            <swiper
                    :slides-per-view="5"
                    :space-between="10"
                    @swiper="onSwiper"
                    @slideChange="onSlideChange"
                    class="swiper"

            >
                <swiper-slide
                        v-for="(item, index) in data.images"
                        :key="index"
                >
                    <img
                            :src="getRealUrl(item)"
                            class="swiper-slide-img"
                            :class="{
                               'active' : index === activeImageIndex
                            }"
                            @mouseover="activeImageIndex = index"
                    />
                </swiper-slide>

            </swiper>

            <div class="swiper-next" @click="goToNextSlide">
                <img class="swiper-prev-img" src="@/assets/images/arrow-right-bold.png"/>
            </div>
        </div>
    </div>
</template>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue';
import { getRealUrl } from "@/utils/ruoyi"
import 'swiper/css';

const props = defineProps({
    // 图片列表
    imageList: {
      type: Array,
      default: []
    },
    // 图片地址前缀
    baseUrl: {
      type: String,
      default: ''
    },
    // 图片激活边框颜色
    activeBorderColor: {
        type: String,
        default: 'green'
    }
});

// 使用 reactive 创建响应式对象
const data = reactive({
    // swiper实例对象
    swiperInstance: null,
    // 当前选中的图片索引
    activeImageIndex: 0,
    // 图片列表
    images: [
    ]
});
const { activeImageIndex } = toRefs(data);

data.images = computed(() => {
    return props.imageList;
});

const onSwiper = (swiper) => {
    data.swiperInstance = swiper;
};
const onSlideChange = () => {
    console.log('slide change');
};

/**
 * 上一个滑动项
 */
function goToPrevSlide() {
    data.swiperInstance.slidePrev();
}

/**
 * 下一张滑动项
 */
function goToNextSlide() {
    data.swiperInstance.slideNext();
}

</script>

<style scoped lang="scss">
.swiper-container {
    --swiper-width: 400px;
    --swiper-height: 300px;
    --swiper-prev-next-width: 25px;
    --swiper-bottom-slide-height: 45px;
    --swiper-bottom-width: 350px;
    --swiper-bottom-slide-width: 60px;
    width: var(--swiper-width);
    background-color: white;
    padding-bottom: 10px;

    .top-swiper {
        width: var(--swiper-width);
        height: var(--swiper-height);
        background-color: white;
        margin-top: 10px;
        margin-bottom: 10px;
        .top-swiper-img {
            width: var(--swiper-width);
            height: var(--swiper-height);
        }
    }

    .bottom-swiper {
        width: var(--swiper-width);
        height: var(--swiper-bottom-slide-height);
        background-color: white;
        margin-top: 10px;
        margin-bottom: 10px;

        .swiper-prev, .swiper-next {
            float: left;
            width: var(--swiper-prev-next-width);
            height: var(--swiper-bottom-slide-height);
            line-height: var(--swiper-bottom-slide-height);

            .swiper-prev-img {
                width: var(--swiper-prev-next-width);
                vertical-align: middle;
            }
        }

        .swiper {
            float: left;
            width: var(--swiper-bottom-width);
            margin: 0 auto;
            background-color: white;

            .swiper-slide-img {
                width: var(--swiper-bottom-slide-width);
                height: var(--swiper-bottom-slide-height);
                object-fit: cover;
            }

            .active {
                border: 2px solid var(--swiper-primary-color);
            }
        }
    }
}
</style>
