import request from '@/utils/request'

export function getWithdrawList(params) {
  return request({
    url: '/withdraw/getOrderList',
    method: 'get',
    params
  })
}

export function manualCallback(data) {
  return request({
    url: '/withdraw/manualCallBack',
    method: 'post',
    data
  })
}
