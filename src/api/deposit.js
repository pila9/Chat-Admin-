import request from '@/utils/request'

export function getOrderList(params) {
  return request({
    url: '/order/getOrderList',
    method: 'get',
    params
  })
}

export function manualCallback(data) {
  return request({
    url: '/order/manualCallback',
    method: 'post',
    data
  })
}
