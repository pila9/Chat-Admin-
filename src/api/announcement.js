import request from '@/utils/request'

export function getAnnouncement(params) {
  return request({
    url: '/account/announcement',
    method: 'get',
    params
  })
}

export function updateAnnouncement(body, id) {
  return request({
    url: `/account/announcement/${id}`,
    method: 'patch',
    data: body
  })
}

export function createAnnouncement(body) {
  return request({
    url: `/account/announcement`,
    method: 'post',
    data: body
  })
}
export function deleteAnnouncement(params, id) {
  return request({
    url: `/account/announcement/${id}`,
    method: 'delete',
    params
  })
}
