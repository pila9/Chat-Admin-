import request from '@/utils/request'

export function getMaintenance(params) {
  return request({
    url: '/account/system-maintenance',
    method: 'get',
    params
  })
}

export function updateMaintenance(params, id) {
  return request({
    url: `/account/system-maintenance/${id}`,
    method: 'patch',
    data: params
  })
}
