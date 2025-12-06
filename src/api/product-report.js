import request from '@/utils/request'

export function getMemberWinLoseReport(params) {
  return request({
    url: '/account/member-report',
    method: 'get',
    params
  })
}

export function getMemberInvalidBetReport(params) {
  return request({
    url: '/account/bet-abnormal',
    method: 'get',
    params
  })
}
export function getHashGame(params) {
  return request({
    url: '/home/hash-game',
    method: 'get',
    params
  })
}

export function getHashCommission(params) {
  return request({
    url: '/account/hash-commission',
    method: 'get',
    params,
  })
}
