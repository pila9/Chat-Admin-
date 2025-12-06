import request from '@/utils/request'

export function getBetAbnormal(params) {
  return request({
    url: '/account/bet-abnormal',
    method: 'get',
    params
  })
}
