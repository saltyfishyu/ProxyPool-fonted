import request from '@/utils/request'

const api = {
  all: '/system/settings/task/all',
  adds: '/system/settings/task/spaceengine/add',
  addr: '/system/settings/task/ros/add',
  addfs: '/system/settings/task/server/add',
  delete: '/system/settings/task/delete'
}

export default api

export function TaskAll (parameter) {
    return request({
        url: api.all,
        method: 'get',
        params: parameter
    })
}

export function TaskAddS (parameter) {
    return request({
        url: api.adds,
        method: 'post',
        data: parameter
    })
}

export function TaskAddR (parameter) {
    return request({
        url: api.addr,
        method: 'post',
        data: parameter
    })
}

export function TaskAddFS (parameter) {
    return request({
        url: api.addfs,
        method: 'post',
        data: parameter
    })
}

export function TaskDelete (parameter) {
    return request({
        url: api.delete,
        method: 'post',
        data: parameter
    })
}
