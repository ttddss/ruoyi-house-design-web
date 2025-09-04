import request from '@/utils/request'

// 获取应用信息
export function getAppInfo() {
    return request({
        url: '/mall/common/appInfo',
        method: 'get'
    })
}