import request from '@/utils/request'

const api = {
  all: '/system/settings/ros/all',
  add: '/system/settings/ros/add',
  checkros: '/system/settings/ros/checkros',
  delete: '/system/settings/ros/delete'
}

export default api

export function RosAll (parameter) {
    return request({
        url: api.all,
        method: 'get',
        params: parameter
    })
}

export function RosAdd (parameter) {
    return request({
        url: api.add,
        method: 'post',
        data: parameter
    })
}

export function RosCheck (parameter) {
    return request({
        url: api.checkros,
        method: 'post',
        data: parameter
    })
}

export function RosDelete (parameter) {
    return request({
        url: api.delete,
        method: 'post',
        data: parameter
    })
}
