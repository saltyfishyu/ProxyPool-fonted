<template>
    <a-card :bordered="false">
        <s-table
            ref="pptppasswdtable"
            size="default"
            :row-key="rowKey"
            :columns="pptppasswdcolumns"
            :data="PPTPPasswdAllData"
        >
        </s-table>
    </a-card>
</template>

<script>
import { STable } from '@/components'
import { PPTPPasswdAll } from '@/api/pptppasswd'

const pptppasswdcolumns = [
    /*
    {
        title: '#',
        dataIndex: 'ID',
        customRender: (text, record, index) => index + 1
    },
    */
    {
        title: 'PPTP用户名',
        dataIndex: 'user'
    },
    {
        title: 'PPTP密码',
        dataIndex: 'pass'
    },
    {
        title: '关联资产',
        dataIndex: 'relatedtargetcount'
    },
    {
        title: '更新时间',
        dataIndex: 'updated'
    }
]

const rowKey = (record) => record.ID// 指定rowKey为ID字段

export default {
    components: {
        STable
    },
    data () {
        this.pptppasswdcolumns = pptppasswdcolumns

        return {
            rowKey,
            PPTPPasswdAllData: parameter => {
                const requestParameters = Object.assign({}, parameter)
                return PPTPPasswdAll(requestParameters)
                .then(res => {
                    if (res.result.data === null) {
                        res.result.data = []
                        return res.result
                    }
                    return res.result
                })
            }
        }
    },
    methods: {
    }
}
</script>
