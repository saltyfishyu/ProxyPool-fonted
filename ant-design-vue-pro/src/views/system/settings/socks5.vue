<template>
    <a-card :bordered="false">
        <s-table
            ref="ss5passwdtable"
            size="default"
            :row-key="rowKey"
            :columns="ss5passwdcolumns"
            :data="Socks5PasswdAllData"
        >
            <span slot="action" slot-scope="text, record">
                <a><a-icon type="edit" @click="handleSocks5ManageForm(record)"></a-icon></a>
            </span>
        </s-table>

        <socks-5-manage-form
            ref="Socks5ManageForm"
            :visible="Socks5ManageFormvisible"
            :loading="confirmLoading"
            :model="mdl"
            @cancel="handleCancel"
            @ok="handleOk"
        ></socks-5-manage-form>
    </a-card>
</template>

<script>
import { STable } from '@/components'
import { Socks5PasswdAll, Socks5PasswdUpdate } from '@/api/ss5passwd'
import Socks5ManageForm from './modules/Socks5ManageForm'

const ss5passwdcolumns = [
    /*
    {
        title: '#',
        dataIndex: 'ID',
        customRender: (text, record, index) => index + 1
    },
    */
    {
        title: 'Socks5用户名',
        dataIndex: 'user'
    },
    {
        title: 'Socks5密码',
        dataIndex: 'pass'
    },
    {
        title: '关联资产',
        dataIndex: 'relatedproxycount'
    },
    {
        title: '更新时间',
        dataIndex: 'updated'
    },
    {
        title: '操作',
        dataIndex: 'action',
        scopedSlots: { customRender: 'action' },
        width: 100
    }
]

const rowKey = (record) => record.ID// 指定rowKey为ID字段

export default {
    components: {
        STable,
        Socks5ManageForm
    },
    data () {
        this.ss5passwdcolumns = ss5passwdcolumns
        return {
            rowKey,
            Socks5PasswdAllData: parameter => {
                const requestParameters = Object.assign({}, parameter)
                return Socks5PasswdAll(requestParameters)
                .then(res => {
                    if (res.result.data === null) {
                        res.result.data = []
                        return res.result
                    }
                    return res.result
                })
            },
            Socks5ManageFormvisible: false,
            confirmLoading: false,
            mdl: null
        }
    },
    methods: {
        handleSocks5ManageForm (record) {
            this.mdl = { ...record }
            this.Socks5ManageFormvisible = true
        },
        handleOk () {
            const form = this.$refs.Socks5ManageForm.form
            form.validateFields((errors, values) => {
                if (!errors) {
                    Socks5PasswdUpdate(values)
                    .then(res => {
                        if (res.status === 0) {
                            this.$message.success(res.message)
                        } else {
                            this.$message.error(res.message)
                        }
                        this.Socks5ManageFormvisible = false
                        this.confirmLoading = false
                        // 重置表单数据
                        form.resetFields()
                        // 刷新表格
                        this.$refs.ss5passwdtable.refresh(false)
                    })
                } else {
                    this.confirmLoading = false
                }
            })
        },
        handleCancel () {
            this.Socks5ManageFormvisible = false
            const form = this.$refs.Socks5ManageForm.form
            form.resetFields() // 清理表单数据（可不做）
        }
    }
}
</script>
