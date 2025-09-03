import request from '@/utils/request'

const api = {
  all: '/proxypool/all',
  regionall: '/proxypool/region/all',
  test: '/proxypool/test',
  test_all: '/proxypool/test_all',
  delete: '/proxypool/delete',
  add: '/proxypool/add',
  update: '/proxypool/update',
  exportabnormalnode: '/proxypool/export/abnormal/node',
  exportsocks5: '/proxypool/export/socks5',
  exportclash: '/proxypool/export/clash'
}

export default api

export function getProxyPoolList (parameter) {
    return request({
        url: api.all,
        method: 'get',
        params: parameter
    })
}

export function ProxyPoolRegionAll (parameter) {
    return request({
        url: api.regionall,
        method: 'get',
        params: parameter
    })
}

export function ProxyPoolTest (parameter) {
    return request({
        url: api.test,
        method: 'post',
        data: parameter
    })
}

export function ProxyPoolTestAll (parameter) {
    return request({
        url: api.test_all,
        method: 'get',
        data: parameter
    })
}

export function ProxyPoolDelete (parameter) {
    return request({
        url: api.delete,
        method: 'post',
        data: parameter
    })
}

export function ProxyPoolAdd (parameter) {
    return request({
        url: api.add,
        method: 'post',
        data: parameter
    })
}

export function ProxyPoolUpdate (parameter) {
    return request({
        url: api.update,
        method: 'post',
        data: parameter
    })
}

export function ProxyPoolExportAbnormalNode (parameter) {
    return request({
        url: api.exportabnormalnode,
        method: 'post',
        data: parameter
    })
}

export function ProxyPoolExportSocks5 (parameter) {
    return request({
        url: api.exportsocks5,
        method: 'post',
        data: parameter
    })
}

export function ProxyPoolExportClash (parameter) {
    return request({
        url: api.exportclash,
        method: 'post',
        data: parameter
    })
}
