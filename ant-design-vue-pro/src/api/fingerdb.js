import request from '@/utils/request'

const api = {
  all: '/vuln/fingerdb/all',
  search: '/vuln/fingerdb/product/search',
  add: '/vuln/fingerdb/add',
  test: '/vuln/fingerdb/test',
  update: '/vuln/fingerdb/update',
  delete: '/vuln/fingerdb/delete'
}

export default api

export function FingerDBAll (parameter) {
    return request({
        url: api.all,
        method: 'get',
        params: parameter
    })
}

export function FingerDBSearch (parameter) {
    return request({
        url: api.search,
        method: 'get',
        params: parameter
    })
}

export function FingerDBAdd (parameter) {
    return request({
        url: api.add,
        method: 'post',
        data: parameter
    })
}

export function FingerDBTest (parameter) {
    return request({
        url: api.test,
        method: 'post',
        data: parameter
    })
}

export function FingerDBUpdate (parameter) {
    return request({
        url: api.update,
        method: 'post',
        data: parameter
    })
}

export function FingerDBDelete (parameter) {
    return request({
        url: api.delete,
        method: 'post',
        data: parameter
    })
}
