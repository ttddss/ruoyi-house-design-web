import request from '@/utils/request'

// 获取支付二维码链接
export function getQrPayLink(query) {
  return request({
    url: '/pay/getQrPayLink',
    method: 'get',
    params: query
  })
}

// 获取二维码订单状态
export function queryQrOrderStatus(qrLinkId) {
  return request({
    url: `/pay/queryQrOrderStatus?qrLinkId=${qrLinkId}`,
    method: 'get'
  })
}


