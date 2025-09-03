import request from '@/utils/request'

const api = {
  all: '/system/settings/pptppasswd/all'
}

export default api

export function PPTPPasswdAll (parameter) {
    return request({
        url: api.all,
        method: 'get',
        params: parameter
    })
}
