import request from '@/utils/request'

export function getMenu(params) {
  return request({
    url: '/account/menus',
    method: 'get',
    params
  })
}

export function getPermissionMenus(params) {
  return request({
    url: '/account/permission-menus',
    method: 'get',
    params
  })
}

export function getRole(params) {
  return request({
    url: '/account/roles',
    method: 'get',
    params
  })
}

export function getRoleData(params, id) {
  return request({
    url: `/account/roles/${id}`,
    method: 'get',
    params
  })
}

export function createAdminRole(params) {
  return request({
    url: '/account/roles',
    method: 'post',
    data: params
  })
}

export function updateAdminRole(params, id) {
  return request({
    url: `/account/roles/${id}`,
    method: 'patch',
    data: params
  })
}

export function getRoleDetail(id) {
  return request({
    url: `/account/roles/${id}`,
    method: 'get'
  })
}

export function getAccountProfile(params) {
  return request({
    url: '/account/admin/profile',
    method: 'get',
    params
  })
}
export function getAdminMenus(params) {
  return request({
    url: '/account/menus',
    method: 'get',
    params
  })
}
