import request from '@/utils/request'

const api = {
    targetnumberinfo: '/dashboard/target/numberinfo',
    targetminismootharea: '/dashboard/target/minismootharea',
    targetbar: '/dashboard/target/bar',
    proxypoolnumberinfo: '/dashboard/proxypool/numberinfo',
    proxypoolminismootharea: '/dashboard/proxypool/minismootharea',
    proxypoolproxymap: '/dashboard/proxypool/proxymap',
    proxypoolpie: '/dashboard/proxypool/proxypoolpie',
    fingerdbnumberinfo: '/dashboard/vuln/fingerdb/numberinfo',
    fingerdbminismootharea: '/dashboard/vuln/fingerdb/minismootharea',
    vulndbnumberinfo: '/dashboard/vuln/vulndb/numberinfo',
    vulndbminismootharea: '/dashboard/vuln/vulndb/minismootharea'
}

export default api

export function TargetNumberInfo (parameter) {
    return request({
        url: api.targetnumberinfo,
        method: 'get',
        params: parameter
    })
}

export function TargetMiniSmoothArea (parameter) {
    return request({
        url: api.targetminismootharea,
        method: 'get',
        params: parameter
    })
}

export function TargetBarData (parameter) {
    return request({
        url: api.targetbar,
        method: 'get',
        params: parameter
    })
}

export function ProxyPoolPie (parameter) {
    return request({
        url: api.proxypoolpie,
        method: 'get',
        params: parameter
    })
}

export function ProxyPoolNumberInfo (parameter) {
    return request({
        url: api.proxypoolnumberinfo,
        method: 'get',
        params: parameter
    })
}

export function ProxyPoolMiniSmoothArea (parameter) {
    return request({
        url: api.proxypoolminismootharea,
        method: 'get',
        params: parameter
    })
}

export function ProxyPoolProxyMap (parameter) {
    return request({
        url: api.proxypoolproxymap,
        method: 'get',
        params: parameter
    })
}

export function FingerDBNumberInfo (parameter) {
    return request({
        url: api.fingerdbnumberinfo,
        method: 'get',
        params: parameter
    })
}

export function FingerDBMiniSmoothArea (parameter) {
    return request({
        url: api.fingerdbminismootharea,
        method: 'get',
        params: parameter
    })
}

export function VulnDBNumberInfo (parameter) {
    return request({
        url: api.vulndbnumberinfo,
        method: 'get',
        params: parameter
    })
}

export function VulnDBMiniSmoothArea (parameter) {
    return request({
        url: api.vulndbminismootharea,
        method: 'get',
        params: parameter
    })
}
