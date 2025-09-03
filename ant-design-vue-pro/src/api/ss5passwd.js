import request from '@/utils/request'

const api = {
  all: '/system/settings/ss5passwd/all',
  relatedall: '/system/settings/ss5passwd/proxy/all',
  update: '/system/settings/ss5passwd/update'
}

export default api

export function Socks5PasswdAll (parameter) {
    return request({
        url: api.all,
        method: 'get',
        params: parameter
    })
}

export function Socks5PasswdRelatedAll (parameter) {
    return request({
        url: api.relatedall,
        method: 'post',
        data: parameter
    })
}

export function Socks5PasswdUpdate (parameter) {
    return request({
        url: api.update,
        method: 'post',
        data: parameter
    })
}
