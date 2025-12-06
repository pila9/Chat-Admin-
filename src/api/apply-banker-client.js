import clientRequest from "@/utils/clientRequest";

export function getBankerReport(params) {
  return clientRequest({
    url: "/member/banker-report",
    method: "get",
    params,
  });
}

export function startBanker(params) {
  return clientRequest({
    url: "member/start-banker",
    method: "post",
    data: params,
  });
}

export function stopBanker(params) {
  return clientRequest({
    url: "member/stop-banker",
    method: "post",
    data: params,
  });
}

export function bankerInfo(params) {
  return clientRequest({
    url: "member/banker-info",
    method: "get",
    params,
  });
}
export function getBankerWallet(params) {
  return clientRequest({
    url: '/member/wallet',
    method: 'get',
    params,
  })
}

export function getBankerConfig(params) {
  return clientRequest({
    url: '/member/banker-config',
    method: 'get',
    params,
  })
}
export function getCheckBanker(params) {
  return clientRequest({
    url: '/member/check-banker',
    method: 'get',
    params,
  })
}
