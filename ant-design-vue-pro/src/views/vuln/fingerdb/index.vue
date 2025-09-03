<template>
    <page-header-wrapper :title="false">
        <a-card :bordered="false">
            <div class="table-page-search-wrapper">
                <a-form layout="inline">
                    <a-row :gutter="48">
                        <a-col :md="8" :sm="24">
                            <a-form-item label="产品名称">
                                <a-input v-model="queryParam.product" placeholder="可输入要搜索的产品名称"/>
                            </a-form-item>
                        </a-col>
                        <a-col :md="8" :sm="24">
                            <a-form-item label="指纹">
                                <a-input v-model="queryParam.condition" placeholder="可输入要搜索的指纹"/>
                            </a-form-item>
                        </a-col>
                        <!--
                        <template v-if="advanced">
                        </template>
                        -->
                        <!-- <a-col :md="!advanced && 8 || 24" :sm="24"> -->
                        <a-col :md="8" :sm="24">
                            <!-- <span class="table-page-search-submitButtons" :style="advanced && { float: 'right', overflow: 'hidden' } || {} "> -->
                            <span class="table-page-search-submitButtons" :style="{ float: 'right', overflow: 'hidden' } || {} ">
                                <a-button type="primary" @click="$refs.table.refresh(true)">查询</a-button>
                                <a-button style="margin-left: 8px" @click="() => this.queryParam = {}">重置</a-button>
                                <!--
                                    <a @click="toggleAdvanced" style="margin-left: 8px">
                                        {{ advanced ? '收起' : '展开' }}
                                        <a-icon :type="advanced ? 'up' : 'down'"/>
                                    </a>
                                -->
                            </span>
                        </a-col>
                    </a-row>
                </a-form>
            </div>

            <div class="table-operator">
                <a-button type="primary" icon="plus" @click="handleFingerDBFormAdd">新增</a-button>
            </div>

            <s-table
                ref="table"
                size="default"
                :row-key="rowKey"
                :columns="columns"
                :data="loadData"
                :pagination="paginationOptions"
            >
                <span slot="Condition" slot-scope="text">
                    <ellipsis :length="50" tooltip>{{ text }}</ellipsis>
                </span>
                <span slot="action" slot-scope="text, record">
                    <a><a-icon type="reload" @click="handleFingerDBFormTest(record)"></a-icon></a>
                    <a-divider type="vertical" />
                    <a-dropdown>
                        <a-menu slot="overlay">
                            <a-menu-item><a @click="handleFingerDBFormTest(record)">测试可用性</a></a-menu-item>
                            <a-menu-item><a @click="handleFingerDBFormUpdate(record)">修改</a></a-menu-item>
                            <a-menu-item><a @click="handleFingerDBDelete(record)">删除</a></a-menu-item>
                        </a-menu>
                        <a><a-icon type="ellipsis"/></a>
                    </a-dropdown>
                </span>
            </s-table>

            <FingerDBFormTest
                ref="FingerDBTestModal"
                :visible="FingerDBFormTestvisible"
                :loading="confirmLoading"
                :model="mdlTest"
                @cancel="handleTestCancel"
                @ok="handleTest"
            ></FingerDBFormTest>

            <FingerDBFormAdd
                ref="FingerDBAddModal"
                :visible="FingerDBFormAddvisible"
                :loading="confirmLoading"
                :model="mdlAdd"
                @cancel="handleAddCancel"
                @ok="handleAdd"
            ></FingerDBFormAdd>

            <FingerDBFormUpdate
                ref="FingerDBUpdateModal"
                :visible="FingerDBFormUpdatevisible"
                :loading="confirmLoading"
                :model="mdlUpdate"
                @cancel="handleUpdateCancel"
                @ok="handleUpdate"
            ></FingerDBFormUpdate>
        </a-card>
    </page-header-wrapper>
</template>

<script>

import { STable, Ellipsis } from '@/components'
import { FingerDBAll, FingerDBAdd, FingerDBTest, FingerDBUpdate, FingerDBDelete } from '@/api/fingerdb'
import FingerDBFormTest from '../modules/FingerDBFormTest.vue'
import FingerDBFormAdd from '../modules/FingerDBFormAdd.vue'
import FingerDBFormUpdate from '../modules/FingerDBFormUpdate.vue'
import { Modal } from 'ant-design-vue'

const columns = [
    /*
    {
        title: '#',
        scopedSlots: { customRender: 'serial' }
    },
    */
    {
        title: '指纹ID',
        dataIndex: 'rule_id'
    },
    {
        title: '产品名称',
        dataIndex: 'product',
        scopedSlots: { customRender: 'serviceinfo' }
    },
    {
        title: '厂商',
        dataIndex: 'company',
        scopedSlots: { customRender: 'company' }
    },
    {
        title: '类别',
        dataIndex: 'category',
        scopedSlots: { customRender: 'category' }
    },
    {
        title: '父类别',
        dataIndex: 'parent_category'
    },
    {
        title: '指纹',
        dataIndex: 'Condition',
        scopedSlots: { customRender: 'Condition' }
    },
    {
        title: '更新时间',
        dataIndex: 'updated',
        sorter: true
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
        Ellipsis,
        FingerDBFormTest,
        FingerDBFormAdd,
        FingerDBFormUpdate
    },
    data () {
        this.columns = columns
        return {
            // 查询条件参数
            queryParam: {},
            rowKey,
            paginationOptions: {
                showTotal: (total) => `总共 ${total} 条`,
                pageSizeOptions: ['10', '20', '50', '100']
            },
            loadData: parameter => {
                const requestParameters = Object.assign({}, parameter, this.queryParam)
                return FingerDBAll(requestParameters)
                .then(res => {
                    if (res.result.data === null) {
                        res.result.data = []
                        return res.result
                    }

                    return res.result
                })
            },
            FingerDBFormTestvisible: false,
            FingerDBFormAddvisible: false,
            FingerDBFormUpdatevisible: false,
            confirmLoading: false,
            mdlTest: null,
            mdlAdd: null,
            mdlUpdate: null
        }
    },
    methods: {
        handleFingerDBFormTest (record) {
            this.mdlTest = record
            this.FingerDBFormTestvisible = true
        },
        handleTest () {
            const form = this.$refs.FingerDBTestModal.form
            this.confirmLoading = true
            form.validateFields((errors, values) => {
                if (!errors) {
                    FingerDBTest(values)
                    .then(res => {
                        if (res.status === 0) {
                            this.$message.success(res.message)
                        } else {
                            this.$message.error(res.message)
                        }
                        this.FingerDBFormTestvisible = false
                        this.confirmLoading = false
                        // 重置表单数据
                        form.resetFields()
                        // 刷新表格
                        this.$nextTick(() => {
                            setTimeout(() => {
                                if (this.$refs.table) {
                                    this.$refs.table.refresh(false) // refresh() 不传参默认值 false 不刷新到分页第一页
                                }
                            }, 500)
                        })
                    })
                } else {
                    this.confirmLoading = false
                }
            })
        },
        handleTestCancel () {
            this.FingerDBFormTestvisible = false
            // const form = this.$refs.FingerDBTestModal.form
            // form.resetFields() // 清理表单数据（可不做）
        },
        handleFingerDBFormAdd () {
            this.mdlAdd = null
            this.FingerDBFormAddvisible = true
        },
        handleAdd () {
            const form = this.$refs.FingerDBAddModal.form
            this.confirmLoading = true
            form.validateFields((errors, values) => {
                if (!errors) {
                    FingerDBAdd(values)
                    .then(res => {
                        if (res.status === 0) {
                            this.$message.success(res.message)
                        } else {
                            this.$message.error(res.message)
                        }
                        this.FingerDBFormAddvisible = false
                        this.confirmLoading = false
                        // 重置表单数据
                        form.resetFields()
                        // 刷新表格
                        this.$nextTick(() => {
                            setTimeout(() => {
                                if (this.$refs.table) {
                                    this.$refs.table.refresh(false) // refresh() 不传参默认值 false 不刷新到分页第一页
                                }
                            }, 500)
                        })
                    })
                } else {
                    this.confirmLoading = false
                }
            })
        },
        handleAddCancel () {
            this.FingerDBFormAddvisible = false
            const form = this.$refs.FingerDBAddModal.form
            form.resetFields() // 清理表单数据（可不做）
        },
        handleFingerDBFormUpdate (record) {
            this.mdlUpdate = record
            this.FingerDBFormUpdatevisible = true
        },
        handleUpdate () {
            const form = this.$refs.FingerDBUpdateModal.form
            this.confirmLoading = true
            form.validateFields((errors, values) => {
                if (!errors) {
                    FingerDBUpdate(values)
                    .then(res => {
                        if (res.status === 0) {
                            this.$message.success(res.message)
                        } else {
                            this.$message.error(res.message)
                        }
                        this.FingerDBFormUpdatevisible = false
                        this.confirmLoading = false
                        // 重置表单数据
                        form.resetFields()
                        // 刷新表格
                        this.$nextTick(() => {
                            setTimeout(() => {
                                if (this.$refs.table) {
                                    this.$refs.table.refresh(false) // refresh() 不传参默认值 false 不刷新到分页第一页
                                }
                            }, 500)
                        })
                    })
                } else {
                    this.confirmLoading = false
                }
            })
        },
        handleUpdateCancel () {
            this.FingerDBFormUpdatevisible = false
            // const form = this.$refs.FingerDBUpdateModal.form
            // form.resetFields() // 清理表单数据（可不做）
        },
        handleFingerDBDelete (record) {
            const requestData = {
                ID: record.ID,
                rule_id: record.rule_id
            }
            Modal.confirm({
                title: `确定要删除 指纹ID: ${record.rule_id} 吗？`,
                icon: 'info-circle',
                content: ``,
                onOk: () => {
                    return new Promise((resolve, reject) => {
                        FingerDBDelete(requestData)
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
                        this.$nextTick(() => {
                            setTimeout(() => {
                                if (this.$refs.table) {
                                    this.$refs.table.refresh(false) // refresh() 不传参默认值 false 不刷新到分页第一页
                                }
                            }, 500)
                        })
                    })
                },
                onCancel () {
                }
            })
        }
    }
}
</script>

<style>
.ant-dropdown-menu-item-disabled a {
    color: rgba(0, 0, 0, 0.25);
    cursor: not-allowed;
}
</style>
