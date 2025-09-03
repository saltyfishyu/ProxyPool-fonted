import request from '@/utils/request'

const api = {
    all: '/proxypool/server/all',
    regionall: '/proxypool/server/region/all',
    update: '/proxypool/server/update',
    export: '/proxypool/server/export',
    export_clash: '/proxypool/server/export/clash',
    manage_all: '/proxypool/server/manage/all',
    manage_add: '/proxypool/server/manage/add',
    manage_check: '/proxypool/server/manage/check',
    manage_update: '/proxypool/server/manage/update',
    manage_delete: '/proxypool/server/manage/delete',
    manage_frp_all: '/proxypool/server/manage/frp/all',
    manage_frp_info_all: '/proxypool/server/manage/frp/info/all',
    manage_frp_add: '/proxypool/server/manage/frp/add',
    manage_frp_check: '/proxypool/server/manage/frp/check',
    manage_frp_update: '/proxypool/server/manage/frp/update',
    manage_frp_delete: '/proxypool/server/manage/frp/delete'
}

export default api

export function ProxyPoolServerList (parameter) {
    return request({
        url: api.all,
        method: 'get',
        params: parameter
    })
}

export function ProxyPoolServerRegionList (parameter) {
    return request({
        url: api.regionall,
        method: 'get',
        params: parameter
    })
}

export function ProxyPoolServerUpdate (parameter) {
    return request({
        url: api.update,
        method: 'post',
        data: parameter
    })
}

export function ProxyPoolServerExport (parameter) {
    return request({
        url: api.export,
        method: 'post',
        data: parameter
    })
}

export function ProxyPoolServerExportClash (parameter) {
    return request({
        url: api.export_clash,
        method: 'post',
        data: parameter
    })
}

export function ProxyPoolServerManageList (parameter) {
    return request({
        url: api.manage_all,
        method: 'get',
        params: parameter
    })
}

export function ProxyPoolServerManageAdd (parameter) {
    return request({
        url: api.manage_add,
        method: 'post',
        data: parameter
    })
}

export function ProxyPoolServerManageCheck (parameter) {
    return request({
        url: api.manage_check,
        method: 'post',
        data: parameter
    })
}

export function ProxyPoolServerManageUpdate (parameter) {
    return request({
        url: api.manage_update,
        method: 'post',
        data: parameter
    })
}

export function ProxyPoolServerManageDelete (parameter) {
    return request({
        url: api.manage_delete,
        method: 'post',
        data: parameter
    })
}

export function FrpDownloadManageList (parameter) {
    return request({
        url: api.manage_frp_all,
        method: 'get',
        params: parameter
    })
}

export function FrpDownloadManageInfoList (parameter) {
    return request({
        url: api.manage_frp_info_all,
        method: 'get',
        params: parameter
    })
}

export function FrpDownloadManageAdd (parameter) {
    return request({
        url: api.manage_frp_add,
        method: 'post',
        data: parameter
    })
}

export function FrpDownloadManageCheck (parameter) {
    return request({
        url: api.manage_frp_check,
        method: 'post',
        data: parameter
    })
}

export function FrpDownloadManageUpdate (parameter) {
    return request({
        url: api.manage_frp_update,
        method: 'post',
        data: parameter
    })
}

export function FrpDownloadManageDelete (parameter) {
    return request({
        url: api.manage_frp_delete,
        method: 'post',
        data: parameter
    })
}
