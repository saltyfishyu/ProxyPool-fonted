<template>
    <a-card :bordered="false">
        <s-table
            ref="rostable"
            size="default"
            :row-key="rowKey"
            :columns="roscolumns"
            :data="RosAllData"
        >
            <span slot="info" slot-scope="text, record">
                <a-space direction="vertical">
                    <a-tag>{{ record.s5user }}</a-tag>
                    <a-tag>{{ record.s5pass }}</a-tag>
                </a-space>
            </span>
            <span slot="status" slot-scope="text" style="display: flex; justify-content: center; align-items: center;">
                <a-badge :status="text | statusTypeFilter" />
            </span>
            <span slot="routecount" slot-scope="text">
                <a-statistic :value="text" :value-style="{ fontSize: '18px' }">
                    <template #suffix>
                        <span>/ 1500</span>
                    </template>
                </a-statistic>
            </span>
            <span slot="action" slot-scope="text, record">
                <a><a-icon type="reload" @click="handleRosCheck(record)"></a-icon></a>
                <a-divider type="vertical" />
                <a><a-icon type="delete" style="color: red;" @click="handleRosDelete(record)"></a-icon></a>
            </span>
        </s-table>

        <div class="table-operator" style="margin-top: 8px">
            <a-button type="primary" icon="plus" @click="handleRosFormAdd">新增</a-button>
        </div>

        <RosAddForm
            ref="RosModal"
            :visible="RosAddFormvisible"
            :loading="confirmLoading"
            :model="mdl"
            @cancel="handleCancel"
            @ok="handleOk"
        ></RosAddForm>
    </a-card>
</template>

<script>
import { STable } from '@/components'
import { RosAll, RosAdd, RosCheck, RosDelete } from '@/api/ros'
import RosAddForm from './modules/RosAddForm'
import { Modal } from 'ant-design-vue'

const roscolumns = [
    /*
    {
        title: '#',
        dataIndex: 'ID',
        customRender: (text, record, index) => index + 1
    },
    */
    {
        title: '服务器',
        dataIndex: 'server'
    },
    {
        title: '用户名',
        dataIndex: 'user'
    },
    {
        title: '密码',
        dataIndex: 'pass'
    },
    {
        title: '详情',
        dataIndex: 'info',
        scopedSlots: { customRender: 'info' }
    },
    {
        title: '状态',
        dataIndex: 'status',
        scopedSlots: { customRender: 'status' }
    },
    {
        title: '响应时间',
        dataIndex: 'delaytime'
    },
    {
        title: '已联动数量',
        dataIndex: 'routecount',
        scopedSlots: { customRender: 'routecount' }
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
        RosAddForm
    },
    filters: {
        statusTypeFilter (type) {
            return statusMap[type].status
        }
    },
    data () {
        this.roscolumns = roscolumns

        return {
            rowKey,
            RosAllData: parameter => {
                const requestParameters = Object.assign({}, parameter)
                return RosAll(requestParameters)
                .then(res => {
                    if (res.result.data === null) {
                        res.result.data = []
                        return res.result
                    }
                    return res.result
                })
            },
            RosAddFormvisible: false,
            confirmLoading: false,
            mdl: null
        }
    },
    methods: {
        handleRosFormAdd () {
            this.mdl = null
            this.RosAddFormvisible = true
        },
        handleOk () {
            const form = this.$refs.RosModal.form
            this.confirmLoading = true
            form.validateFields((errors, values) => {
                if (!errors) {
                    RosAdd(values)
                    .then(res => {
                        if (res.status === 0) {
                            this.$message.success(res.message)
                        } else {
                            this.$message.error(res.message)
                        }
                        this.RosAddFormvisible = false
                        this.confirmLoading = false
                        // 重置表单数据
                        form.resetFields()
                        // 刷新表格
                        this.$refs.rostable.refresh(false)
                    })
                } else {
                    this.confirmLoading = false
                }
            })
        },
        handleCancel () {
            this.RosAddFormvisible = false
            const form = this.$refs.RosModal.form
            form.resetFields() // 清理表单数据（可不做）
        },
        handleRosCheck (record) {
            const requestData = {
                ID: record.ID,
                server: record.server,
                user: record.user
            }
            RosCheck(requestData)
            .then(response => {
                if (response.status === 0) {
                    this.$message.success(response.message)
                } else {
                    this.$message.error(response.message)
                }
                setTimeout(() => {
                    this.$refs.rostable.refresh(false) // refresh() 不传参默认值 false 不刷新到分页第一页
                }, 500)
            })
            .catch(() => {
                setTimeout(() => {
                    this.$refs.rostable.refresh(false) // refresh() 不传参默认值 false 不刷新到分页第一页
                }, 500)
            })
        },
        handleRosDelete (record) {
            const requestData = {
                ID: record.ID,
                server: record.server,
                user: record.user
            }
            Modal.confirm({
                title: `确定要删除 ${record.server} 吗？`,
                icon: 'info-circle',
                content: ``,
                onOk: () => {
                    return new Promise((resolve, reject) => {
                        RosDelete(requestData)
                        .then(response => {
                            if (response.status === 0) {
                                this.$message.success(response.message)
                            } else {
                                this.$message.error(response.message)
                            }
                            resolve()
                        })
                    })
                    .then(() => {
                        setTimeout(() => {
                            this.$refs.rostable.refresh(false)
                        }, 500)
                    })
                },
                onCancel () {
                }
            })
        }
    }
}
</script>
