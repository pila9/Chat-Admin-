import request from '@/utils/request'

export function fetchDashboardData() {
  return request({
    url: '/captcha',
    method: 'get'
    // params: {
    //   chain_id: 1
    // }
  }).then(response => response)
}

export function getMembers(params) {
  return request({
    url: '/account/dashboard/members',
    method: 'get',
    params
  })
}
export function getBets(params) {
  return request({
    url: '/account/dashboard/bets',
    method: 'get',
    params
  })
}
export function getChart(params) {
  return request({
    url: '/account/dashboard/chart',
    method: 'get',
    params
  })
}
