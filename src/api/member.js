import request from '@/utils/request'

export function getMember(params) {
  return request({
    url: '/account/member',
    method: 'get',
    params
  })
}

export function changeMemberPassword(body) {
  return request({
    url: '/account/member',
    method: 'patch',
    body: body
  })
}

export function changeAgent(data) {
  return request({
    url: '/account/member/change-agent',
    method: 'patch',
    data
  })
}

export function changePassword(body) {
  return request({
    url: '/account/member/change-password',
    method: 'patch',
    data: body
  })
}

export function updateStatus(body) {
  return request({
    url: '/account/member/set-status',
    method: 'patch',
    data: body
  })
}

export function getMemberReport(params) {
  return request({
    url: '/account/member-report',
    method: 'get',
    params
  })
}
export function quotaAdjustment(data) {
  return request({
    url: '/account/member/quota-adjustment',
    method: 'post',
    data
  })
}
