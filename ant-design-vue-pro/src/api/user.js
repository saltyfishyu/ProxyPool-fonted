import request from '@/utils/request'

const api = {
    login: '/user/login',
    all: '/system/settings/user/all',
    add: '/system/settings/user/add'
}

export default api

export function UserLogin (parameter) {
    return request({
        url: api.login,
        method: 'post',
        data: parameter
    })
}

export function UserAll (parameter) {
    return request({
        url: api.all,
        method: 'get',
        params: parameter
    })
}

export function UserAdd (parameter) {
    return request({
        url: api.add,
        method: 'post',
        data: parameter
    })
}
