import request from '@/utils/request'

export function getRiskConfig() {
  return request({
    url: '/system/getRiskConfig',
    method: 'get'
  })
}

export function saveRiskConfig(data) {
  return request({
    url: '/system/saveRiskConfig',
    method: 'post',
    data
  })
}
