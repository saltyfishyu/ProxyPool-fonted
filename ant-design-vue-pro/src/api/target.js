import request from '@/utils/request'

const api = {
  all: '/target/all',
  info: '/target/info',
  httptest: '/target/http/test',
  pptptest: '/target/pptp/test',
  pptptosocks5: '/target/pptp/toss5',
  rosall: '/target/pptp/toss5/ros/all',
  add: '/target/add',
  delete: '/target/delete',
  vulndetect: '/target/vuln/detect',
  socks5infofromros: '/target/pptp/toss5/ros/ss5info',
  rosupdate: '/target/pptp/ros/update'
}

export default api

export function TargetAll (parameter) {
    return request({
        url: api.all,
        method: 'get',
        params: parameter
    })
}

export function TargetInfo (parameter) {
    return request({
        url: api.info,
        method: 'post',
        data: parameter
    })
}

export function TargetHTTPTest (parameter) {
    return request({
        url: api.httptest,
        method: 'post',
        data: parameter
    })
}

export function TargetPPTPTest (parameter) {
    return request({
        url: api.pptptest,
        method: 'post',
        data: parameter
    })
}

export function TargetAdd (parameter) {
    return request({
        url: api.add,
        method: 'post',
        data: parameter
    })
}

export function TargetPPTPtoSocks5 (parameter) {
    return request({
        url: api.pptptosocks5,
        method: 'post',
        data: parameter
    })
}

export function TargetPPTPRosAll (parameter) {
    return request({
        url: api.rosall,
        method: 'get',
        params: parameter
    })
}

export function TargetDelete (parameter) {
    return request({
        url: api.delete,
        method: 'post',
        data: parameter
    })
}

export function TargetVulnDetect (parameter) {
    return request({
        url: api.vulndetect,
        method: 'post',
        data: parameter
    })
}

export function Socks5InfoFromRos (parameter) {
    return request({
        url: api.socks5infofromros,
        method: 'get',
        params: parameter
    })
}

export function TargetRosUpdate (parameter) {
    return request({
        url: api.rosupdate,
        method: 'post',
        data: parameter
    })
}
