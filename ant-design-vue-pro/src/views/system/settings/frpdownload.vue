<template>
    <a-card :bordered="false">
        <s-table
            ref="frptable"
            size="default"
            :row-key="rowKey"
            :columns="frpcolumns"
            :data="FrpAllData"
        >
            <span slot="status" slot-scope="text" style="display: flex; justify-content: center; align-items: center;">
                <a-badge :status="text | statusTypeFilter" />
            </span>
            <span slot="action" slot-scope="text, record">
                <a><a-icon type="reload" @click="handleFrpDownloadCheck(record)"></a-icon></a>
                <a-divider type="vertical" />
                <a><a-icon type="edit" @click="handleFrpDownloadFormUpdate(record)"></a-icon></a>
                <a-divider type="vertical" />
                <a><a-icon type="delete" style="color: red;" @click="handleFrpDownloadDelete(record)"></a-icon></a>
            </span>
        </s-table>

        <div class="table-operator" style="margin-top: 8px">
            <a-button type="primary" icon="plus" @click="handleFrpDownloadFormAdd">新增</a-button>
        </div>

        <FrpDownloadAddForm
            ref="FrpDownloadAddModal"
            :visible="FrpDownloadAddFormVisible"
            :loading="confirmLoading"
            :model="mdl"
            @cancel="handleCancel"
            @ok="handleOk"
        ></FrpDownloadAddForm>

        <FrpDownloadUpdateForm
            ref="FrpDownloadUpdateModal"
            :visible="FrpDownloadUpdateFormVisible"
            :loading="confirmLoading"
            :model="mdlUpdate"
            @cancel="handleUpdateCancel"
            @ok="handleUpdateOk"
        ></FrpDownloadUpdateForm>
    </a-card>
</template>

<script>
import { STable } from '@/components'
import { FrpDownloadManageList, FrpDownloadManageAdd, FrpDownloadManageCheck, FrpDownloadManageUpdate, FrpDownloadManageDelete } from '@/api/proxypool_server'
import FrpDownloadAddForm from './modules/FrpDownloadAddForm.vue'
import FrpDownloadUpdateForm from './modules/FrpDownloadUpdateForm.vue'

const frpcolumns = [
    {
        title: 'URL',
        dataIndex: 'url'
    },
    {
        title: '密码',
        dataIndex: 'password'
    },
    {
        title: '状态',
        dataIndex: 'status',
        scopedSlots: { customRender: 'status' }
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
        FrpDownloadAddForm,
        FrpDownloadUpdateForm
    },
    filters: {
        statusTypeFilter (type) {
            return statusMap[type].status
        }
    },
    data () {
        this.frpcolumns = frpcolumns

        return {
            rowKey,
            FrpAllData: parameter => {
                const requestParameters = Object.assign({}, parameter)
                return FrpDownloadManageList(requestParameters)
                .then(res => {
                    if (res.result.data === null) {
                        res.result.data = []
                        return res.result
                    }
                    return res.result
                })
            },
            FrpDownloadAddFormVisible: false,
            confirmLoading: false,
            mdl: null,
            FrpDownloadUpdateFormVisible: false,
            mdlUpdate: null
        }
    },
    methods: {
        handleFrpDownloadFormAdd () {
            this.mdl = null
            this.FrpDownloadAddFormVisible = true
        },
        handleOk () {
            const form = this.$refs.FrpDownloadAddModal.form
            this.confirmLoading = true
            form.validateFields((errors, values) => {
                if (!errors) {
                    FrpDownloadManageAdd(values)
                    .then(res => {
                        if (res.status === 0) {
                            this.$message.success(res.message)
                        } else {
                            this.$message.error(res.message)
                        }
                        this.FrpDownloadAddFormVisible = false
                        this.confirmLoading = false
                        // 重置表单数据
                        form.resetFields()
                        // 刷新表格
                        this.$refs.frptable.refresh(false)
                    })
                } else {
                    this.confirmLoading = false
                }
            })
        },
        handleCancel () {
            this.FrpDownloadAddFormVisible = false
            const form = this.$refs.FrpDownloadAddModal.form
            form.resetFields()
        },
        handleFrpDownloadCheck (record) {
            const requestData = {
                ID: record.ID,
                url: record.url,
                password: record.password
            }
            FrpDownloadManageCheck(requestData)
            .then(response => {
                if (response.status === 0) {
                    this.$message.success(response.message)
                } else {
                    this.$message.error(response.message)
                }
                this.$nextTick(() => {
                    setTimeout(() => {
                        if (this.$refs.table) {
                            this.$refs.frptable.refresh(false) // refresh() 不传参默认值 false 不刷新到分页第一页
                        }
                    }, 500)
                })
            })
            .catch(() => {
                this.$nextTick(() => {
                    setTimeout(() => {
                        if (this.$refs.table) {
                            this.$refs.frptable.refresh(false) // refresh() 不传参默认值 false 不刷新到分页第一页
                        }
                    }, 500)
                })
            })
        },
        handleFrpDownloadFormUpdate (record) {
            this.mdlUpdate = record
            this.FrpDownloadUpdateFormVisible = true
        },
        handleUpdateOk () {
            const form = this.$refs.FrpDownloadUpdateModal.form
            this.confirmLoading = true
            form.validateFields((errors, values) => {
                if (!errors) {
                    FrpDownloadManageUpdate(values)
                    .then(res => {
                        if (res.status === 0) {
                            this.$message.success(res.message)
                        } else {
                            this.$message.error(res.message)
                        }
                        this.FrpDownloadUpdateFormVisible = false
                        this.confirmLoading = false
                        // 重置表单数据
                        form.resetFields()
                        // 刷新表格
                        this.$refs.frptable.refresh(false)
                    })
                } else {
                    this.confirmLoading = false
                }
            })
        },
        handleUpdateCancel (record) {
            this.FrpDownloadUpdateFormVisible = false
            const form = this.$refs.FrpDownloadUpdateModal.form
            form.resetFields()
        },
        handleFrpDownloadDelete (record) {
            const requestData = {
                ID: record.ID,
                url: record.url,
                password: record.password
            }
            FrpDownloadManageDelete(requestData)
            .then(response => {
                if (response.status === 0) {
                    this.$message.success(response.message)
                } else {
                    this.$message.error(response.message)
                }
                this.$nextTick(() => {
                    setTimeout(() => {
                        if (this.$refs.table) {
                            this.$refs.frptable.refresh(false) // refresh() 不传参默认值 false 不刷新到分页第一页
                        }
                    }, 500)
                })
            })
            .catch(() => {
                this.$nextTick(() => {
                    setTimeout(() => {
                        if (this.$refs.table) {
                            this.$refs.frptable.refresh(false) // refresh() 不传参默认值 false 不刷新到分页第一页
                        }
                    }, 500)
                })
            })
        }
    }
}
</script>
