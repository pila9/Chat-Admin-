import request from '@/utils/request'

export function createAccount(body) {
  return request({
    url: '/account/admin',
    method: 'post',
    data: body
  })
}

export function getAccountAdminList(params) {
  return request({
    url: '/account/admin',
    method: 'get',
    params
  })
}

export function updateAccount(body, id) {
  return request({
    url: `/account/admin/${id}`,
    method: 'put',
    data: body
  })
}

export function deleteAccount(id) {
  return request({
    url: `/account/admin/${id}`,
    method: 'delete'
  })
}

export function changePassword(body) {
  return request({
    url: '/account/admin/change-password',
    method: 'post',
    data: body
  })
}

export function resetPassword(body) {
  return request({
    url: '/account/admin/reset-password',
    method: 'post',
    data: body
  })
}
