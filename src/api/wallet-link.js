import request from '@/utils/request'

export function getWalletLink() {
  return request({
    url: '/account/wallet-link',
    method: 'get'
  })
}

export function updateWalletLink(params) {
  return request({
    url: '/account/wallet-link',
    method: 'patch',
    body: params
  })
}
