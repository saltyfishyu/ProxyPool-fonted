<template>
    <page-header-wrapper :title="false">
        <a-card :bordered="false">
            <div class="table-page-search-wrapper">
            </div>

            <div class="table-operator">
                <a-button type="primary" icon="plus" @click="handleTaskFormAdd">新增</a-button>
            </div>

            <s-table
                ref="tasktable"
                size="default"
                :row-key="rowKey"
                :columns="taskcolumns"
                :data="TaskAllData"
            >
                <span slot="tasktype" slot-scope="text, record">
                    <span v-if="record.tasktype === 'spaceengine'">空间测绘引擎导入</span>
                    <span v-else-if="record.tasktype === 'ros'">ROS节点同步</span>
                    <span v-else-if="record.tasktype === 'fserver'">Server代理池信息同步</span>
                </span>
                <span slot="taskinfo" slot-scope="text, record">
                    <a-space direction="vertical">
                        <a-tag v-if="record.source != null" :bordered="false"> 来源: {{ record.source }} </a-tag>
                        <a-tag v-if="record.app != null" :bordered="false"> 应用: {{ record.app }} </a-tag>
                        <a-tag v-if="record.pageSize != null" :bordered="false"> 数量: {{ record.pageSize }} </a-tag>
                        <a-tag v-if="record.server != null" :bordered="false"> ROS节点: {{ record.server }} </a-tag>
                        <a-tag v-if="record.url != null" :bordered="false"> URL: {{ record.url }} </a-tag>
                        <a-tag v-if="record.authorization != null" :bordered="false"> Basic-Auth: {{ record.authorization }} </a-tag>
                    </a-space>
                </span>
                <span slot="action" slot-scope="text, record">
                    <a @click="handleTaskDelete(record)"><a-icon type="delete" style="color: red;"></a-icon></a>
                </span>
            </s-table>

            <TaskForm
                ref="TaskModal"
                :visible="TaskFormvisible"
                :loading="confirmLoading"
                :model="mdl"
                @cancel="handleCancel"
                @ok="handleOk"
            ></TaskForm>
        </a-card>
    </page-header-wrapper>
</template>

<script>
import { STable } from '@/components'
import { TaskAll, TaskAddS, TaskAddR, TaskAddFS, TaskDelete } from '@/api/task'
import TaskForm from './modules/TaskForm'
import { Modal } from 'ant-design-vue'

const taskcolumns = [
    /*
    {
        title: '#',
        dataIndex: 'ID',
        customRender: (text, record, index) => index + 1
    },
    */
    {
        title: '名称',
        dataIndex: 'name'
    },
    {
        title: '定时任务类型',
        dataIndex: 'tasktype',
        scopedSlots: { customRender: 'tasktype' }
    },
    {
        title: '详情',
        dataIndex: 'taskinfo',
        scopedSlots: { customRender: 'taskinfo' }
    },
    {
        title: '定时时间(小时)',
        dataIndex: 'roundtime'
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
        TaskForm
    },
    data () {
        this.taskcolumns = taskcolumns
        return {
            rowKey,
            TaskAllData: parameter => {
                const requestParameters = Object.assign({}, parameter)
                return TaskAll(requestParameters)
                .then(res => {
                    if (res.result.data === null) {
                        res.result.data = []
                        return res.result
                    }
                    const data = res.result.data
                    if (Array.isArray(data)) {
                        data.forEach(record => {
                            // 解析serviceinfo字符串
                            const serviceInfoParts = record.taskinfo.split(',')
                            // 遍历解析后的部分并分配给相应的属性
                            serviceInfoParts.forEach(part => {
                                const parts = part.split(':')
                                if (parts.length === 2) {
                                    const [key, value] = part.split(':')
                                    if (key && value) {
                                        record[key.trim()] = value.trim()
                                    }
                                } else {
                                    const key = parts[0]
                                    const value = parts.slice(1).join(':').trim()
                                    record[key.trim()] = value
                                }
                            })
                        })
                    }
                    res.result.data = data
                    return res.result
                })
            },
            TaskFormvisible: false,
            confirmLoading: false,
            mdl: null
        }
    },
    methods: {
        handleTaskFormAdd () {
            this.mdl = null
            this.TaskFormvisible = true
        },
        handleOk () {
            const form = this.$refs.TaskModal.form
            this.confirmLoading = true
            form.validateFields((errors, values) => {
                if (!errors) {
                    // console.log('values', values)
                    // {tasktype: 'spaceengine', source: 'fofa', app: 'Netis-AP', roundtime: '24'}
                    if (values.tasktype === 'spaceengine') {
                        TaskAddS(values)
                        .then(res => {
                            if (res.status === 0) {
                                this.$message.success(res.message)
                            } else {
                                this.$message.error(res.message)
                            }
                            this.TaskFormvisible = false
                            this.confirmLoading = false
                            // 重置表单数据
                            form.resetFields()
                            // 刷新表格
                            this.$refs.tasktable.refresh(false)
                        })
                    } else if (values.tasktype === 'ros') {
                        TaskAddR(values)
                        .then(res => {
                            if (res.status === 0) {
                                this.$message.success(res.message)
                            } else {
                                this.$message.error(res.message)
                            }
                            this.TaskFormvisible = false
                            this.confirmLoading = false
                            // 重置表单数据
                            form.resetFields()
                            // 刷新表格
                            this.$refs.tasktable.refresh(false)
                        })
                    } else if (values.tasktype === 'fserver') {
                        TaskAddFS(values)
                        .then(res => {
                            if (res.status === 0) {
                                this.$message.success(res.message)
                            } else {
                                this.$message.error(res.message)
                            }
                            this.TaskFormvisible = false
                            this.confirmLoading = false
                            // 重置表单数据
                            form.resetFields()
                            // 刷新表格
                            this.$refs.tasktable.refresh(false)
                        })
                    }
                } else {
                    this.confirmLoading = false
                }
            })
        },
        handleCancel () {
            this.TaskFormvisible = false
            const form = this.$refs.TaskModal.form
            form.resetFields() // 清理表单数据（可不做）
        },
        handleTaskDelete (record) {
            const requestData = {
                ID: record.ID,
                name: record.name,
                tasktype: record.tasktype,
                taskinfo: record.taskinfo
            }
            Modal.confirm({
                title: `确定要删除 ${record.name} 吗？`,
                icon: 'info-circle',
                content: ``,
                onOk: () => {
                    return new Promise((resolve, reject) => {
                        TaskDelete(requestData)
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
                            this.$refs.tasktable.refresh(false)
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
