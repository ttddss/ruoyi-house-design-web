import request from '@/utils/request'

// 查询评价列表
export function listEvaluate(query) {
  return request({
    url: '/mall/evaluate/list',
    method: 'get',
    params: query
  })
}

// 查询评价统计
export function getEvaluateStatics(blueprintsId) {
  return request({
    url: `/mall/evaluate/statics?blueprintsId=${blueprintsId}`,
    method: 'get'
  })
}

// 查询评价详细
export function getEvaluate(id) {
  return request({
    url: '/system/evaluate/' + id,
    method: 'get'
  })
}

// 新增评价
export function addEvaluate(data) {
  return request({
    url: '/mall/evaluate',
    method: 'post',
    data: data
  })
}


// 删除评价
export function delEvaluate(id) {
  return request({
    url: '/system/evaluate/' + id,
    method: 'delete'
  })
}
