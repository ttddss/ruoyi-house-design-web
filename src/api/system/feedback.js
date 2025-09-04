import request from '@/utils/request'



// 提交反馈
export function submitFeedback(data) {
  return request({
    url: '/mall/feedback',
    method: 'post',
    data: data
  })
}


