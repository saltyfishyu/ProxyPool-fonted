<template>
    <page-header-wrapper :title="false">
        <a-card :bordered="false">
            <div class="table-page-search-wrapper">
                <a-form layout="inline">
                    <a-row :gutter="48">
                        <a-col :md="8" :sm="24">
                            <a-form-item label="漏洞名称">
                                <a-input v-model="queryParam.name" placeholder="可输入要搜索的漏洞名称或文件名"/>
                            </a-form-item>
                        </a-col>
                        <a-col :md="8" :sm="24">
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
                <a-button type="primary" icon="plus" @click="handleVulnDBFormAdd">新增</a-button>
            </div>

            <s-table
                ref="table"
                size="default"
                :row-key="rowKey"
                :columns="columns"
                :data="loadData"
                :pagination="paginationOptions"
            >
                <span slot="product" slot-scope="text, record">
                    <a-tag v-for="(product, index) in record.product" :key="index" v-if="index < 5">{{ product }}</a-tag>
                    <a-tag v-if="record.product.length > 5">...</a-tag>
                </span>
                <span slot="action" slot-scope="text, record">
                    <a @click="handleVulnDBFormTest(record)"><a-icon type="fire"></a-icon></a>
                    <a-divider type="vertical" />
                    <a-dropdown>
                        <a-menu slot="overlay">
                            <a-menu-item><a @click="handleVulnDBFormTest(record)">漏洞利用</a></a-menu-item>
                            <a-menu-item><a @click="handleVulnDBFormUpdate(record)">修改</a></a-menu-item>
                            <a-menu-item><a @click="handleVulnDBDelete(record)">删除</a></a-menu-item>
                        </a-menu>
                        <a><a-icon type="ellipsis"/></a>
                    </a-dropdown>
                </span>
            </s-table>

            <VulnDBFormAdd
                ref="VulnDBAddModal"
                :visible="VulnDBFormAddvisible"
                :loading="confirmLoading"
                :model="mdlAdd"
                @cancel="handleAddCancel"
                @ok="handleAdd"
            ></VulnDBFormAdd>

            <VulnDBFormTest
                ref="VulnDBTestModal"
                :visible="VulnDBFormTestvisible"
                :loading="confirmLoading"
                :model="mdlTest"
                @cancel="handleTestCancel"
                @ok="handleTest"
            ></VulnDBFormTest>

            <VulnDBFormUpdate
                ref="VulnDBUpdateModal"
                :visible="VulnDBFormUpdatevisible"
                :loading="confirmLoading"
                :model="mdlUpdate"
                @cancel="handleUpdateCancel"
                @ok="handleUpdate"
            ></VulnDBFormUpdate>
        </a-card>
    </page-header-wrapper>
</template>

<script>

import { STable, Ellipsis } from '@/components'
import { VulnDBAll, VulnDBAdd, VulnDBTest, VulnDBUpdate, VulnDBDelete } from '@/api/vulndb'
import VulnDBFormAdd from '../modules/VulnDBFormAdd.vue'
import VulnDBFormTest from '../modules/VulnDBFormTest.vue'
import VulnDBFormUpdate from '../modules/VulnDBFormUpdate.vue'
import { Modal } from 'ant-design-vue'

const columns = [
    /*
    {
        title: '#',
        scopedSlots: { customRender: 'serial' }
    },
    */
    {
        title: '名称',
        dataIndex: 'name'
    },
    {
        title: '命名',
        dataIndex: 'filename'
    },
    {
        title: '影响产品',
        dataIndex: 'product',
        scopedSlots: { customRender: 'product' }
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
        VulnDBFormAdd,
        VulnDBFormTest,
        VulnDBFormUpdate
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
                return VulnDBAll(requestParameters)
                .then(res => {
                    if (res.result.data === null) {
                        res.result.data = []
                        return res.result
                    }

                    const data = res.result.data
                    if (Array.isArray(data)) {
                        data.forEach(record => {
                            // 解析product字符串
                            record.product = record.product.split(',')
                        })
                    }
                    res.result.data = data
                    return res.result
                })
            },
            VulnDBFormAddvisible: false,
            VulnDBFormTestvisible: false,
            VulnDBFormUpdatevisible: false,
            confirmLoading: false,
            mdlAdd: null,
            mdlTest: null,
            mdlUpdate: null
        }
    },
    methods: {
        handleVulnDBFormAdd () {
            this.mdlAdd = null
            this.VulnDBFormAddvisible = true
        },
        handleAdd () {
            const form = this.$refs.VulnDBAddModal.form
            this.confirmLoading = true
            form.validateFields((errors, values) => {
                if (!errors) {
                    VulnDBAdd(values)
                    .then(res => {
                        if (res.status === 0) {
                            this.$message.success(res.message)
                        } else {
                            this.$message.error(res.message)
                        }
                        this.VulnDBFormAddvisible = false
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
            this.VulnDBFormAddvisible = false
            const form = this.$refs.VulnDBAddModal.form
            form.resetFields() // 清理表单数据（可不做）
        },
        handleVulnDBFormUpdate (record) {
            this.mdlUpdate = record
            this.VulnDBFormUpdatevisible = true
        },
        handleUpdate () {
            const form = this.$refs.VulnDBUpdateModal.form
            this.confirmLoading = true
            form.validateFields((errors, values) => {
                console.log(values)
                if (!errors) {
                    VulnDBUpdate(values)
                    .then(res => {
                        if (res.status === 0) {
                            this.$message.success(res.message)
                        } else {
                            this.$message.error(res.message)
                        }
                        this.VulnDBFormUpdatevisible = false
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
            this.VulnDBFormUpdatevisible = false
        },
        handleVulnDBFormTest (record) {
            this.mdlTest = record
            this.VulnDBFormTestvisible = true
        },
        handleTest () {
            const form = this.$refs.VulnDBTestModal.form
            this.confirmLoading = true
            form.validateFields((errors, values) => {
                console.log(values)
                if (!errors) {
                    VulnDBTest(values)
                    .then(res => {
                        if (res.status === 0) {
                            this.$message.success(res.message)
                        } else {
                            this.$message.error(res.message)
                        }
                        this.VulnDBFormTestvisible = false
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
            this.VulnDBFormTestvisible = false
        },
        handleVulnDBDelete (record) {
            const requestData = {
                ID: record.ID,
                filename: record.filename
            }
            Modal.confirm({
                title: `确定要删除 POC ID: ${record.ID} 文件名: ${record.filename} 吗？`,
                icon: 'info-circle',
                content: ``,
                onOk: () => {
                    return new Promise((resolve, reject) => {
                        VulnDBDelete(requestData)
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
