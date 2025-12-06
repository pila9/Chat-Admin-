import request from '@/utils/request';

export function getPlatformCommission(params) {
  return request({
    url: '/account/platform-commission',
    method: 'get',
    params
  })
};