import request from '@/utils/request'

export function viewApiKey() {
  return request({
    url: '/system/viewApiKey',
    method: 'get'
  })
}
