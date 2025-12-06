import request from '@/utils/request'

export function fetchWalletRules(walletType) {
  return request({
    url: '/wallet/getWalletRule',
    method: 'get',
    params: { wallet_type: walletType }
  })
}

export function setWalletRule(payload) {
  return request({
    url: '/wallet/setWalletRule',
    method: 'post',
    data: payload
  })
}
