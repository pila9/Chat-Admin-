import request from '@/utils/request'

export function getConfigList() {
  return request({
    url: '/account/platform/currency',
    method: 'get'
  })
}

export function getBetLimitConfig(params) {
  return request({
    url: '/account/bet-limit-config',
    method: 'get',
    params
  })
}

export function getTermConfig(params) {
  return request({
    url: '/account/term-config',
    method: 'get',
    params
  })
}

export function getGameType(params) {
  return request({
    url: '/account/hash-game',
    method: 'get',
    params
  })
}
