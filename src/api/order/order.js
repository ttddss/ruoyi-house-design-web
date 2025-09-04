import request from '@/utils/request'

/**
 * 查询我的订单
 * @param query
 */
export function myOrder(query) {
  return request({
    url: '/mall/order/myOrder',
    method: 'get',
    params: query
  })
}

