import request from '@/utils/request'

export function getPlatformCommission(params) {
  return request({
    url: '/account/platform-commission',
    method: 'get',
    params
  })
}

export function getHashCommission(params) {
  return request({
    url: '/account/hash-commission',
    method: 'get',
    params
  })
}
