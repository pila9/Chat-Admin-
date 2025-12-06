import request from '@/utils/request'

export function fetchCurrency() {
  return request({
    url: '/account/platform/currency',
    method: 'get'
  }).then(response => response)
}
