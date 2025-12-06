import request from '@/utils/request'

export function changePassword(data) {
  return request({
    url: '/account/admin/change-password',
    method: 'post',
    data
  })
}
