import request from '@/utils/request';

export function getConfig(params) {
  return request({
    url: '/account/banker-config',
    method: 'get',
    params
  })
}

export function createConfig(params) {
  return request({
    url: '/account/banker-config',
    method: 'post',
    data: params
  })
}

export function setupBlackBanker(params) {
  return request({
    url: '/account/banker-order-ratio',
    method: 'post',
    data: params
  })
}

export function getBankerList(params) {
  return request({
    url: '/account/bet-limit-config',
    method: 'get',
    params
  })
}

export function verifyBanker(params) {
  return request({
    url: '/account/banker/verify',
    method: 'post',
    data: params
  })
}

export function loginBanker(params) {
  return request({
    url: '/account/banker/login',
    method: 'post',
    data: params
  })
}
