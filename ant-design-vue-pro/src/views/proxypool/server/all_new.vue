<template>
    <page-header-wrapper :title="false">
        <a-card :bordered="false">
            <a-collapse>
                <a-collapse-panel header="1" key="1">
                </a-collapse-panel>
            </a-collapse>
        </a-card>
    </page-header-wrapper>
</template>

<script>

import { STable } from '@/components'
import { ProxyPoolServerManageList, ProxyPoolServerList } from '@/api/proxypool_server'
import { Collapse as ACollapse, Table as ATable } from 'ant-design-vue'

const fserverManageColumns = [
    {
        title: '备注',
        dataIndex: 'remark',
        scopedSlots: { customRender: 'remark' }
    },
    {
        title: '主节点',
        dataIndex: 'url'
    },
    {
        title: 'JWT-Token',
        dataIndex: 'authorization'
    }
]

const fserverManageKey = (record) => record.ID

const fserverColumns = [
{
        title: '代理信息',
        dataIndex: 'proxy_info'
    },
    {
        title: '机器名',
        dataIndex: 'hostname'
    },
    {
        title: '操作系统',
        dataIndex: 'os'
    },
    {
        title: '架构',
        dataIndex: 'arch'
    },
    {
        title: '外网IP',
        dataIndex: 'out_ip'
    },
    {
        title: '区域',
        dataIndex: 'region',
        scopedSlots: { customRender: 'region' }
    },
    {
        title: '归属',
        dataIndex: 'belong',
        scopedSlots: { customRender: 'belong' }
    },
    {
        title: '内网IP',
        dataIndex: 'in_ip',
        scopedSlots: { customRender: 'in_ip' }
    },
    {
        title: '用户',
        dataIndex: 'user'
    },
    {
        title: '带宽',
        dataIndex: 'speed',
        scopedSlots: { customRender: 'speed' }
    },
    {
        title: '更新时间',
        dataIndex: 'updated'
    }
]

const fserverKey = (record) => record.ID

export default {
    components: {
        STable,
        ACollapse,
        ATable
    },
    data () {
        this.fserverManageColumns = fserverManageColumns
        this.fserverColumns = fserverColumns
        return {
            // 查询条件参数
            queryParam: {},
            fserverManageKey,
            fserverKey,
            paginationOptions: {
                showTotal: (total) => `总共 ${total} 条`,
                pageSizeOptions: ['10', '20', '50', '100']
            },
            loadfserverManageData: parameter => {
                const requestParameters = Object.assign({}, parameter, this.queryParam)
                return ProxyPoolServerManageList(requestParameters)
                .then(res => {
                    if (res.result.data === null) {
                        res.result.data = []
                        return res.result
                    }
                    const data = res.result.data
                    if (Array.isArray(data)) {
                        data.forEach(record => {
                            record.editableremark = false
                        })
                    }
                    res.result.data = data
                    return res.result
                })
            },
            fserverData: null
        }
    },
    mounted () {
        this.loadfserverData()
    },
    methods: {
        loadfserverData () {
            ProxyPoolServerList()
            .then(res => {
                if (res.result.data === null) {
                    res.result.data = []
                    this.fserverData = res.result.data
                }
                const data = res.result.data
                if (Array.isArray(data)) {
                    data.forEach(record => {
                        record.editableremark = false
                    })
                }
                res.result.data = data
                this.fserverData = res.result.data
            })
        }
    }
}
</script>
