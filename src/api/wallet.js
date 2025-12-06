import request from '@/utils/request'

export function getWalletRule(params) {
  return request({
    url: '/account/wallet-rule',
    method: 'get',
    params
  })
}

export function getWalletLog(params) {
  console.log('params:', params)
  return request({
    url: '/account/wallet-transfer-log',
    method: 'get',
    params
  })
}

export function addWalletRule(body) {
  return request({
    url: '/account/wallet-rule',
    method: 'post',
    data: body
  })
}

export function getWalletList(params) {
  return request({
    url: '/account/wallet',
    method: 'get',
    params
  })
}

export function createWallet(params) {
  console.log('request body : ', params)
  return request({
    url: '/account/wallet',
    method: 'post',
    data: params
  })
}

export function updateWallet(params) {
  console.log('request body : ', params)
  return request({
    url: '/account/wallet',
    method: 'put',
    data: params
  })
}

export function deleteWallet(params) {
  return request({
    url: '/account/wallet',
    method: 'delete',
    data: params
  })
}
