<template>
    <page-header-wrapper :title="false">
        <a-card :bordered="false">
            <div class="table-page-search-wrapper">
            </div>

            <div class="table-operator">
                <a-button type="primary" icon="plus" @click="handleUserFormAdd">新增</a-button>
            </div>

            <s-table
                ref="usertable"
                size="default"
                :row-key="rowKey"
                :columns="usercolumns"
                :data="UserAllData"
            >
                <span slot="role" slot-scope="text, record">
                    <span v-if="record.role === 'user'">普通用户</span>
                    <span v-else>test</span>
                </span>
                <span slot="resourcecount" slot-scope="text, record">
                    <a-statistic :value="text" :value-style="{ fontSize: '18px' }">
                        <template #suffix>
                            <span>/ {{ record.limitresourcecount }}</span>
                        </template>
                    </a-statistic>
                </span>
                <span slot="isfreshused" slot-scope="text, record">
                    <span v-if="record.isfreshused === false">未刷新</span>
                    <span v-else>已刷新</span>
                </span>
                <span slot="action" slot-scope="text, record">
                    <a @click="handleUserDelete(record)"><a-icon type="delete" style="color: red;"></a-icon></a>
                    <a-divider type="vertical" />
                    <a-dropdown>
                        <a-menu slot="overlay">
                            <a-menu-item><a @click="handleResourceDaily(record)">每日下发资源</a></a-menu-item>
                            <a-menu-item><a @click="handleUserDelete(record)">删除</a></a-menu-item>
                        </a-menu>
                        <a><a-icon type="ellipsis"/></a>
                    </a-dropdown>
                </span>
            </s-table>

            <UserAddForm
                ref="UserModal"
                :visible="UserFormvisible"
                :loading="confirmLoading"
                :model="mdl"
                @cancel="handleCancel"
                @ok="handleOk"
            ></UserAddForm>
        </a-card>
    </page-header-wrapper>
</template>

<script>
import { STable } from '@/components'
import { UserAll, UserAdd } from '@/api/user'
import UserAddForm from './modules/UserAddForm.vue'

const usercolumns = [
    /*
    {
        title: '#',
        dataIndex: 'ID',
        customRender: (text, record, index) => index + 1
    },
    */
    {
        title: '昵称',
        dataIndex: 'name'
    },
    {
        title: '用户名',
        dataIndex: 'user'
    },
    {
        title: '角色',
        dataIndex: 'role',
        scopedSlots: { customRender: 'role' }
    },
    {
        title: '已分配资源(当日)',
        dataIndex: 'resourcecount',
        scopedSlots: { customRender: 'resourcecount' }
    },
    {
        title: '是否刷新资源(当日)',
        dataIndex: 'isfreshused',
        scopedSlots: { customRender: 'isfreshused' }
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
        UserAddForm
    },
    data () {
        this.usercolumns = usercolumns
        return {
            rowKey,
            UserAllData: parameter => {
                const requestParameters = Object.assign({}, parameter)
                return UserAll(requestParameters)
                .then(res => {
                    if (res.result.data === null) {
                        res.result.data = []
                        return res.result
                    }
                    return res.result
                })
            },
            UserFormvisible: false,
            confirmLoading: false,
            mdl: null
        }
    },
    methods: {
        handleUserFormAdd () {
            this.mdl = null
            this.UserFormvisible = true
        },
        handleOk () {
            const form = this.$refs.UserModal.form
            this.confirmLoading = true
            form.validateFields((errors, values) => {
                if (!errors) {
                    UserAdd(values)
                    .then(res => {
                        if (res.status === 0) {
                            this.$message.success(res.message)
                        } else {
                            this.$message.error(res.message)
                        }
                        this.UserFormvisible = false
                        this.confirmLoading = false
                        // 重置表单数据
                        form.resetFields()
                        // 刷新表格
                        this.$refs.usertable.refresh(false)
                    })
                } else {
                    this.confirmLoading = false
                }
            })
        },
        handleCancel () {
            this.UserFormvisible = false
            const form = this.$refs.UserModal.form
            form.resetFields() // 清理表单数据（可不做）
        },
        handleResourceDaily (record) {
        },
        handleUserDelete (record) {
        }
    }
}
</script>
