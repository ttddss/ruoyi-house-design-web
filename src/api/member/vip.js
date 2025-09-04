import request from '@/utils/request'

// 查询vip列表
export function listVip(query) {
  return request({
    url: '/mall/member/vip/list',
    method: 'get'
  })
}


