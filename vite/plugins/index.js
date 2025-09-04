import vue from '@vitejs/plugin-vue'

import createAutoImport from './auto-import'
import createSvgIcon from './svg-icon'
import createCompression from './compression'
import createSetupExtend from './setup-extend'
import { visualizer } from 'rollup-plugin-visualizer';
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
// import  PluginImportToCDN   from 'vite-plugin-cdn-import'



export default function createVitePlugins(viteEnv, isBuild = false) {
    const vitePlugins = [vue()]
    vitePlugins.push(createAutoImport())
	vitePlugins.push(createSetupExtend())
    vitePlugins.push(createSvgIcon(isBuild))
    vitePlugins.push(visualizer({
        open: true, // 打包完成后自动打开报告
        filename: 'bundle-analysis.html' // 输出文件名
    }));
    // 自动导入、按需加载elementplus组件（可以减小打包体积）
    vitePlugins.push(
        AutoImport({
            resolvers: [ElementPlusResolver()]
        })
    );
    vitePlugins.push(
        Components({
            resolvers: [ElementPlusResolver()],
        })
    );
    // 引入cdn加速
    // 下面是两个常用的国外的免费cdn
    // UNPKG：https://unpkg.com
    // jsDelivr ：https://www.jsdelivr.com
    // vitePlugins.push(
    //     ...PluginImportToCDN({
    //         // cdn访问链接url
    //         prodUrl: 'https://cdn.jsdelivr.net/npm/{name}@{version}/{path}',
    //         modules: [
    //             // 'vue',
    //             // {
    //             //     name: 'vue',
    //             //     var: 'Vue',
    //             //     path: 'https://cdn.jsdelivr.net/npm/vue@3.3.9/dist/vue.global.min.js'
    //             // },
    //             // {
    //             //     name: 'vue-demi',
    //             //     var: 'VueDemi',
    //             //     path: 'https://cdn.jsdelivr.net/npm/vue-demi@0.14.6/lib/index.iife.min.js',
    //             // },
    //             // {
    //             //     // 完整cdn地址：https://cdn.jsdelivr.net/npm/@vue-office/docx@1.6.3/lib/v3/vue-office-docx.umd.min.js
    //             //     // 包名
    //             //     name: '@vue-office/docx',
    //             //     // 版本
    //             //     version: '1.6.3',
    //             //     // 根据main.js中定义的来
    //             //     var: 'VueOfficeDocx',
    //             //     // 文件路径
    //             //     path: 'lib/v3/vue-office-docx.umd.min.js'
    //             // },
    //             // {
    //             //     // 包名
    //             //     name: '@vue-office/pptx',
    //             //     // 版本
    //             //     version: '1.0.1',
    //             //     // 根据main.js中定义的来
    //             //     var: 'VueOfficePptx',
    //             //     // 文件路径
    //             //     path: 'lib/v3/vue-office-pptx.umd.min.js'
    //             // },
    //             // {
    //             //     // 包名
    //             //     name: '@vue-office/pdf',
    //             //     // 版本
    //             //     version: '2.0.10',
    //             //     // 根据main.js中定义的来
    //             //     var: 'VueOfficePdf',
    //             //     // 文件路径
    //             //     path: 'lib/v3/vue-office-pdf.umd.min.js'
    //             // },
    //             // {
    //             //     // 包名
    //             //     name: '@vue-office/excel',
    //             //     // 版本
    //             //     version: '1.7.14',
    //             //     // 根据main.js中定义的来
    //             //     var: 'VueOfficeExcel',
    //             //     // 文件路径
    //             //     path: 'lib/v3/vue-office-excel.umd.min.js'
    //             // },
    //             // {
    //             //     // 包名
    //             //     name: 'vue-pdf-embed',
    //             //     // 版本
    //             //     version: '2.1.2',
    //             //     // 根据main.js中定义的来
    //             //     var: 'VuePdfEmbed',
    //             //     // 文件路径
    //             //     path: 'dist/index.umd.min.js'
    //             // }
    //         ]
    //     })
    // );
	isBuild && vitePlugins.push(...createCompression(viteEnv))
    return vitePlugins
}
