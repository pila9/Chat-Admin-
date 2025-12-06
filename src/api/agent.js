import request from '@/utils/request'

export function getCommission(params) {
  return request({
    url: '/account/agent-commission-config',
    method: 'get',
    params
  })
}

export function createCommission(params) {
  return request({
    url: '/account/agent-commission-config',
    method: 'post',
    data: params
  })
}

export function getAgentCodeList(params) {
  return request({
    url: `/account/agent/codes`,
    method: 'get',
    params
  })
}
