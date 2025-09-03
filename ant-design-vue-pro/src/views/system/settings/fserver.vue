<template>
    <a-card :bordered="false">
        <s-table
            ref="fservertable"
            size="default"
            :row-key="rowKey"
            :columns="fservercolumns"
            :data="FServerAllData"
        >
            <span slot="status" slot-scope="text" style="display: flex; justify-content: center; align-items: center;">
                <a-badge :status="text | statusTypeFilter" />
            </span>
            <span slot="action" slot-scope="text, record">
                <a><a-icon type="reload" @click="handleFServerManageCheck(record)"></a-icon></a>
                <a-divider type="vertical" />
                <a><a-icon type="edit" @click="handleFServerFormUpdate(record)"></a-icon></a>
                <a-divider type="vertical" />
                <a><a-icon type="delete" style="color: red;" @click="handleFServerManageDelete(record)"></a-icon></a>
            </span>
        </s-table>

        <div class="table-operator" style="margin-top: 8px">
            <a-button type="primary" icon="plus" @click="handleFServerFormAdd">新增</a-button>
        </div>

        <FServerAddForm
            ref="FServerModal"
            :visible="FServerAddFormVisibile"
            :loading="confirmLoading"
            :model="mdl"
            @cancel="handleCancel"
            @ok="handleOk"
        ></FServerAddForm>

        <FServerUpdateForm
            ref="FServerManageUpdateModal"
            :visible="FServerManageUpdateFormVisible"
            :loading="confirmLoading"
            :model="mdlUpdate"
            @cancel="handleUpdateCancel"
            @ok="handleUpdateOk"
        ></FServerUpdateForm>
    </a-card>
</template>

<script>
import { STable } from '@/components'
import { ProxyPoolServerManageList, ProxyPoolServerManageAdd, ProxyPoolServerManageCheck, ProxyPoolServerManageUpdate, ProxyPoolServerManageDelete } from '@/api/proxypool_server'
import FServerAddForm from './modules/FServerAddForm'
import FServerUpdateForm from './modules/FServerUpdateForm'

const fservercolumns = [
    {
        title: 'URL',
        dataIndex: 'url'
    },
    {
        title: 'Basic-Auth',
        dataIndex: 'authorization'
    },
    {
        title: '状态',
        dataIndex: 'status',
        scopedSlots: { customRender: 'status' }
    },
    {
        title: '已联动数量',
        dataIndex: 'fserver_count',
        scopedSlots: { customRender: 'fserver_count' }
    },
    {
        title: '更新时间',
        dataIndex: 'updated'
    },
    {
        title: '操作',
        dataIndex: 'action',
        scopedSlots: { customRender: 'action' },
        width: 140
    }
]

const statusMap = {
  0: {
    status: 'default'
  },
  1: {
    status: 'success'
  },
  2: {
    status: 'error'
  }
}

const rowKey = (record) => record.ID// 指定rowKey为ID字段

export default {
    components: {
        STable,
        FServerAddForm,
        FServerUpdateForm
    },
    filters: {
        statusTypeFilter (type) {
            return statusMap[type].status
        }
    },
    data () {
        this.fservercolumns = fservercolumns

        return {
            rowKey,
            FServerAllData: parameter => {
                const requestParameters = Object.assign({}, parameter)
                return ProxyPoolServerManageList(requestParameters)
                .then(res => {
                    if (res.result.data === null) {
                        res.result.data = []
                        return res.result
                    }
                    return res.result
                })
            },
            FServerAddFormVisibile: false,
            confirmLoading: false,
            mdl: null,
            FServerManageUpdateFormVisible: false,
            mdlUpdate: null
        }
    },
    methods: {
        handleFServerFormAdd () {
            this.mdl = null
            this.FServerAddFormVisibile = true
        },
        handleOk () {
            const form = this.$refs.FServerModal.form
            this.confirmLoading = true
            form.validateFields((errors, values) => {
                if (!errors) {
                    ProxyPoolServerManageAdd(values)
                    .then(res => {
                        if (res.status === 0) {
                            this.$message.success(res.message)
                        } else {
                            this.$message.error(res.message)
                        }
                        this.FServerAddFormVisibile = false
                        this.confirmLoading = false
                        // 重置表单数据
                        form.resetFields()
                        // 刷新表格
                        this.$refs.fservertable.refresh(false)
                    })
                } else {
                    this.confirmLoading = false
                }
            })
        },
        handleCancel () {
            this.FServerAddFormVisibile = false
            const form = this.$refs.FServerModal.form
            form.resetFields()
        },
        handleFServerManageCheck (record) {
            const requestData = {
                ID: record.ID,
                url: record.url,
                authorization: record.authorization
            }
            ProxyPoolServerManageCheck(requestData)
            .then(response => {
                if (response.status === 0) {
                    this.$message.success(response.message)
                } else {
                    this.$message.error(response.message)
                }
                this.$nextTick(() => {
                    setTimeout(() => {
                        if (this.$refs.table) {
                            this.$refs.table.refresh(false) // refresh() 不传参默认值 false 不刷新到分页第一页
                        }
                    }, 500)
                })
            })
            .catch(() => {
                this.$nextTick(() => {
                    setTimeout(() => {
                        if (this.$refs.table) {
                            this.$refs.table.refresh(false) // refresh() 不传参默认值 false 不刷新到分页第一页
                        }
                    }, 500)
                })
            })
        },
        handleFServerFormUpdate (record) {
            this.mdlUpdate = record
            this.FServerManageUpdateFormVisible = true
        },
        handleUpdateOk () {
            const form = this.$refs.FServerManageUpdateModal.form
            this.confirmLoading = true
            form.validateFields((errors, values) => {
                if (!errors) {
                    ProxyPoolServerManageUpdate(values)
                    .then(res => {
                        if (res.status === 0) {
                            this.$message.success(res.message)
                        } else {
                            this.$message.error(res.message)
                        }
                        this.FServerManageUpdateFormVisible = false
                        this.confirmLoading = false
                        // 重置表单数据
                        form.resetFields()
                        // 刷新表格
                        this.$refs.fservertable.refresh(false)
                    })
                } else {
                    this.confirmLoading = false
                }
            })
        },
        handleUpdateCancel () {
            this.FServerManageUpdateFormVisible = false
            const form = this.$refs.FServerManageUpdateModal.form
            form.resetFields()
        },
        handleFServerManageDelete (record) {
            const requestData = {
                ID: record.ID,
                url: record.url,
                authorization: record.authorization
            }
            ProxyPoolServerManageDelete(requestData)
            .then(response => {
                if (response.status === 0) {
                    this.$message.success(response.message)
                } else {
                    this.$message.error(response.message)
                }
                this.$nextTick(() => {
                    setTimeout(() => {
                        if (this.$refs.table) {
                            this.$refs.table.refresh(false) // refresh() 不传参默认值 false 不刷新到分页第一页
                        }
                    }, 500)
                })
            })
            .catch(() => {
                this.$nextTick(() => {
                    setTimeout(() => {
                        if (this.$refs.table) {
                            this.$refs.table.refresh(false) // refresh() 不传参默认值 false 不刷新到分页第一页
                        }
                    }, 500)
                })
            })
        }
    }
}
</script>
