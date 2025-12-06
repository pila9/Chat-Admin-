import request from '@/utils/request'

export function fetchIpWhitelist(query) {
  return request({
    url: '/system/getIpWhitelist',
    method: 'get',
    params: query
  })
}

export function createIpWhitelist(data) {
  return request({
    url: '/system/setIpWhitelist',
    method: 'post',
    data
  })
}

export function deleteIpWhitelist(data) {
  return request({
    url: '/system/delIpWhitelist',
    method: 'post',
    data
  })
}
