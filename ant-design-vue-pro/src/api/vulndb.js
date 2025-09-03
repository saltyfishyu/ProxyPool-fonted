import request from '@/utils/request'

const api = {
  all: '/vuln/vulndb/all',
  add: '/vuln/vulndb/add',
  test: '/vuln/vulndb/test',
  update: '/vuln/vulndb/update',
  delete: '/vuln/vulndb/delete',
  search: '/vuln/vulndb/name/search'
}

export default api

export function VulnDBAll (parameter) {
    return request({
        url: api.all,
        method: 'get',
        params: parameter
    })
}

export function VulnDBAdd (parameter) {
    return request({
        url: api.add,
        method: 'post',
        data: parameter
    })
}

export function VulnDBTest (parameter) {
    return request({
        url: api.test,
        method: 'post',
        data: parameter
    })
}

export function VulnDBUpdate (parameter) {
    return request({
        url: api.update,
        method: 'post',
        data: parameter
    })
}

export function VulnDBDelete (parameter) {
    return request({
        url: api.delete,
        method: 'post',
        data: parameter
    })
}

export function VulnDBSearch (parameter) {
    return request({
        url: api.search,
        method: 'get',
        params: parameter
    })
}
