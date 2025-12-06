import request from '@/utils/request'

export function getGameOdd(params) {
  return request({
    url: '/account/get-odds',
    method: 'get',
    params
  })
}

export function getGame(params) {
  return request({
    url: '/home/hash-game',
    method: 'get',
    params
  })
}

export function setupOdd(params) {
  console.log(params)
  return request({
    url: '/account/odds/setup',
    method: 'post',
    data: params
  })
}
export function getGameAccount(params) {
  return request({
    url: '/account/hash-game',
    method: 'get',
    params
  })
}
