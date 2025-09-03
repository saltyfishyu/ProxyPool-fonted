<template>
    <page-header-wrapper :title="false">
        <a-card :bordered="false">
            <div class="table-page-search-wrapper">
                <a-form layout="inline">
                    <a-row :gutter="48">
                        <a-col :md="6" :sm="24">
                            <a-form-item label="目标">
                                <a-input v-model="queryParam.target" placeholder="可输入IP或IP:端口"/>
                            </a-form-item>
                        </a-col>
                        <a-col :md="6" :sm="24">
                            <a-form-item label="服务">
                                <a-select v-model="queryParam.service" placeholder="请选择服务类型" default-value="" allowClear>
                                    <a-select-option value="HTTP">HTTP</a-select-option>
                                    <a-select-option value="PPTP">PPTP</a-select-option>
                                </a-select>
                            </a-form-item>
                        </a-col>
                        <a-col :md="6" :sm="24">
                            <a-form-item label="异常条目">
                                <a-select v-model="queryParam.rossync" placeholder="是否查询ROS同步异常条目" default-value="" allowClear>
                                    <a-select-option value="YES">是</a-select-option>
                                    <a-select-option value="NO">否</a-select-option>
                                </a-select>
                            </a-form-item>
                        </a-col>
                        <!--
                        <template v-if="advanced">
                        </template>
                        -->
                        <!-- <a-col :md="!advanced && 8 || 24" :sm="24"> -->
                        <a-col :md="6" :sm="24">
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

            <s-table
                ref="table"
                size="default"
                :row-key="rowKey"
                :columns="columns"
                :data="loadData"
                :pagination="paginationOptions"
            >
                <span slot="ip" slot-scope="text, record">
                    <a-space direction="vertical">
                        <span v-if="record.service === 'HTTP'">{{ record.ip }}</span>
                        <a-tag v-if="record.ddns != null && record.service === 'PPTP'" :bordered="false"> DDNS: {{ record.ddns }} </a-tag>
                        <a-tag v-if="record.ip != null && record.service === 'PPTP'" :bordered="false"> IP: {{ record.ip }} </a-tag>
                    </a-space>
                </span>
                <span slot="serviceinfo" slot-scope="text, record">
                    <a-space direction="vertical">
                        <a-tag v-if="record.title != null" :bordered="false" color="#108ee9"> 标题: {{ record.title }} </a-tag>
                        <a-tag v-if="record.finger != null" :bordered="false" color="magenta"> 指纹: {{ record.finger }} </a-tag>
                        <a-tag v-if="record.user != null" :bordered="false" color="#108ee9"> PPTP用户名: {{ record.user }} </a-tag>
                        <a-tag v-if="record.pass != null" :bordered="false" color="magenta"> PPTP密码: {{ record.pass }} </a-tag>
                        <a-tag v-if="record.pptpstatus != null && record.pptpstatus === '1'" :bordered="false" color="green"> PPTP连接状态: success </a-tag>
                        <a-tag v-if="record.pptpstatus != null && record.pptpstatus === '2'" :bordered="false" color="red"> PPTP连接状态: failed </a-tag>
                        <a-tag v-if="record.socks5status != null && record.socks5status === '1'" :bordered="false" color="green"> Socks5连接状态: success </a-tag>
                        <a-tag v-if="record.socks5status != null && record.socks5status === '2'" :bordered="false" color="red"> Socks5连接状态: failed </a-tag>
                        <a-tag v-if="record.server != null">ROS节点: {{ record.server }}</a-tag>
                        <a-tag v-if="record.rnum != null">路由表编号: {{ record.rnum }}</a-tag>
                        <a-tag v-if="record.pptpoutnum != null">PPTP编号: {{ record.pptpoutnum }}</a-tag>
                        <a-tag v-for="(vuln, index) in record.vulns" :key="index">命中 {{ vuln }}</a-tag>
                    </a-space>
                </span>
                <span slot="region" slot-scope="text">
                    <ellipsis :length="10" tooltip>{{ text }}</ellipsis>
                </span>
                <span slot="belong" slot-scope="text">
                    <ellipsis :length="10" tooltip>{{ text }}</ellipsis>
                </span>
                <span slot="action" slot-scope="text, record">
                    <a @click="handleServiceTest(record)"><a-icon type="reload"></a-icon></a>
                    <a-divider type="vertical" />
                    <a-dropdown>
                        <a-menu slot="overlay">
                            <a-menu-item><a @click="handleInfo(record)">IP信息探测</a></a-menu-item>
                            <a-menu-item><a @click="handleServiceTest(record)">服务探测</a></a-menu-item>
                            <a-menu-item v-if="record.pptpstatus != null && record.pptpstatus === '1'"><a @click="handleTargetPPTPtoSocks5Form(record)">代理池联动</a></a-menu-item>
                            <a-menu-item v-show="record.serivce === 'PPTP'" v-else disabled><a>代理池联动</a></a-menu-item>
                            <a-menu-item v-show="record.service === 'HTTP'"><a @click="handleTargetVulnDetectForm(record)">漏洞利用</a></a-menu-item>
                            <a-menu-item v-show="record.rnum != null && record.pptpoutnum != null && record.server != null"><a @click="handleTargetRosUpdateForm(record)">ROS信息更新</a></a-menu-item>
                            <a-menu-item><a @click="handleDelete(record)">删除</a></a-menu-item>
                        </a-menu>
                        <a><a-icon type="ellipsis"/></a>
                    </a-dropdown>
                </span>
            </s-table>

            <TargetPPTPTestForm
                ref="TargetPPTPTestForm"
                :visible="TargetPPTPTestvisible"
                :loading="confirmLoading"
                :model="mdlTest"
                @cancel="handleTargetPPTPTestCancel"
                @ok="handleTargetPPTPTestOk"
            />

            <TargetPPTPtoSocks5Form
                ref="TargetPPTPtoSocks5Form"
                :visible="TargetPPTPtoSocks5visible"
                :loading="confirmLoading"
                :model="mdlPTS"
                @cancel="handleTargetPPTPtoSocks5Cancel"
                @ok="handleTargetPPTPtoSocks5Ok"
            >
            </TargetPPTPtoSocks5Form>

            <TargetVulnDetectForm
                ref="TargetVulnDetectForm"
                :visible="TargetVulnDetectvisible"
                :loading="confirmLoading"
                :model="mdlVD"
                @cancel="handleTargetVulnDetectCancel"
                @ok="handleTargetVulnDetectOk"
            >
            </TargetVulnDetectForm>

            <TargetRosUpdateForm
                ref="TargetRosUpdateForm"
                :visible="TargetRosUpdatevisible"
                :loading="confirmLoading"
                :model="mdlRU"
                @cancel="handleTargetRosUpdateCancel"
                @ok="handleTargetRosUpdateOk"
            >
            </TargetRosUpdateForm>
        </a-card>
    </page-header-wrapper>
</template>

<script>

import { STable, Ellipsis } from '@/components'
import { TargetAll, TargetInfo, TargetHTTPTest, TargetPPTPTest, TargetPPTPtoSocks5, TargetDelete, TargetVulnDetect, TargetRosUpdate } from '@/api/target'
import TargetPPTPTestForm from './modules/TargetPPTPTestForm'
import TargetPPTPtoSocks5Form from './modules/TargetPPTPtoSocks5Form'
import TargetVulnDetectForm from './modules/TargetVulnDetectForm.vue'
import TargetRosUpdateForm from './modules/TargetRosUpdateForm.vue'
import { Modal } from 'ant-design-vue'

const columns = [
    /*
    {
        title: '#',
        scopedSlots: { customRender: 'serial' }
    },
    */
    {
        title: '#',
        dataIndex: 'ID',
        customRender: (text, record, index) => index + 1
    },
    {
        title: 'IP',
        dataIndex: 'ip',
        scopedSlots: { customRender: 'ip' }
    },
    {
        title: '端口',
        dataIndex: 'port'
    },
    {
        title: '服务',
        dataIndex: 'service'
    },
    {
        title: '服务详情',
        dataIndex: 'serviceinfo',
        scopedSlots: { customRender: 'serviceinfo' },
        width: 100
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
        TargetPPTPTestForm,
        TargetPPTPtoSocks5Form,
        TargetVulnDetectForm,
        TargetRosUpdateForm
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
                return TargetAll(requestParameters)
                .then(res => {
                    if (res.result.data === null) {
                        res.result.data = []
                        return res.result
                    }
                    const data = res.result.data
                    if (Array.isArray(data)) {
                        data.forEach(record => {
                            // 解析ip字符串
                            const IPParts = record.ip.split(',')
                            // 遍历解析后的部分并分配给相应的属性
                            IPParts.forEach(part => {
                                const [key, value] = part.split(':')
                                if (key && value) {
                                    record[key.trim()] = value.trim()
                                } else {
                                    record[key.trim()] = ''
                                }
                            })
                            // 解析serviceinfo字符串
                            const serviceInfoParts = record.serviceinfo.split(',')
                            // 遍历解析后的部分并分配给相应的属性
                            serviceInfoParts.forEach(part => {
                                const [key, value] = part.split(':')
                                if (key && value) {
                                    record[key.trim()] = value.trim()
                                }
                            })
                            if (record.vulns && record.vulns.length > 0) {
                                record.vulns = record.vulns.split('&')
                            }
                        })
                    }
                    res.result.data = data

                    return res.result
                })
            },
            TargetPPTPTestvisible: false,
            TargetPPTPtoSocks5visible: false,
            TargetVulnDetectvisible: false,
            TargetRosUpdatevisible: false,
            confirmLoading: false,
            mdlTest: null,
            mdlPTS: null,
            mdlVD: null,
            mdlRU: null
        }
    },
    methods: {
        handleInfo (record) {
            this.$message.info(<span>IP信息探测需要一点时间 <br/>注: 平台每12个小时会全部探测一次</span>)
            const requestData = {
                ID: record.ID,
                ddns: record.ddns,
                target: record.ip + ':' + record.port,
                service: record.service
            }
            TargetInfo(requestData)
            .then(response => {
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
        handleServiceTest (record) {
            if (record.service === 'HTTP') {
                this.$message.info(<span>HTTP服务探测需要一点时间</span>)
                const requestData = {
                    ID: record.ID,
                    target: record.ip + ':' + record.port,
                    service: record.service
                }
                TargetHTTPTest(requestData)
                .then(response => {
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
            } else if (record.service === 'PPTP') {
                this.handleTargetPPTPTestForm(record)
            }
        },
        handleTargetPPTPTestForm (record) {
            this.TargetPPTPTestvisible = true
            this.mdlTest = { ...record }
        },
        handleTargetPPTPTestOk () {
            this.$message.info(<span>PPTP服务探测需要一点时间</span>)
            const form = this.$refs.TargetPPTPTestForm.form
            this.confirmLoading = true
            form.validateFields((errors, values) => {
                if (!errors) {
                    // console.log('values', values)
                    // {ID: 113, ip: '203.128.218.52', port: 1723, service: 'PPTP', user: 'test', pass: 'test'}
                    if (values.ID > 0) {
                        // 修改 e.g.
                        TargetPPTPTest(values)
                        .then(res => {
                            this.TargetPPTPTestvisible = false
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
                    }
                } else {
                    this.confirmLoading = false
                }
            })
        },
        handleTargetPPTPTestCancel () {
            this.TargetPPTPTestvisible = false
        },
        handleTargetVulnDetectForm (record) {
            this.TargetVulnDetectvisible = true
            this.mdlVD = { ...record }
        },
        handleTargetVulnDetectOk () {
            const form = this.$refs.TargetVulnDetectForm.form
            this.confirmLoading = true
            form.validateFields((errors, values) => {
                if (!errors) {
                    if (values.ID > 0) {
                        TargetVulnDetect(values)
                        .then(res => {
                            this.TargetVulnDetectvisible = false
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
                    }
                } else {
                    this.confirmLoading = false
                }
            })
        },
        handleTargetVulnDetectCancel () {
            this.TargetVulnDetectvisible = false
        },
        handleTargetPPTPtoSocks5Form (record) {
            this.TargetPPTPtoSocks5visible = true
            this.mdlPTS = { ...record }
        },
        handleTargetPPTPtoSocks5Ok () {
            this.$message.info(<span>代理池联动需要一点时间</span>)
            const form = this.$refs.TargetPPTPtoSocks5Form.form
            this.confirmLoading = true
            form.validateFields((errors, values) => {
                if (!errors) {
                    // console.log('values', values)
                    // {ID: 113, ip: '203.128.218.52', port: 1723, service: 'PPTP', user: 'test', pass: 'test'}
                    if (values.ID > 0) {
                        // 修改 e.g.
                        TargetPPTPtoSocks5(values)
                        .then(response => {
                            if (response.status === 0) {
                                this.$message.success(response.message)
                            } else {
                                this.$message.error(response.message)
                            }
                            this.TargetPPTPtoSocks5visible = false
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
                    }
                } else {
                    this.confirmLoading = false
                }
            })
        },
        handleTargetPPTPtoSocks5Cancel () {
            this.TargetPPTPtoSocks5visible = false
        },
        handleTargetRosUpdateForm (record) {
            this.TargetRosUpdatevisible = true
            this.mdlRU = { ...record }
        },
        handleTargetRosUpdateOk () {
            const form = this.$refs.TargetRosUpdateForm.form
            this.confirmLoading = true
            form.validateFields((errors, values) => {
                if (!errors) {
                    if (values.ID > 0) {
                        // 修改 e.g.
                        TargetRosUpdate(values)
                        .then(response => {
                            if (response.status === 0) {
                                this.$message.success(response.message)
                            } else {
                                this.$message.error(response.message)
                            }
                            this.TargetRosUpdatevisible = false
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
                    }
                } else {
                    this.confirmLoading = false
                }
            })
        },
        handleTargetRosUpdateCancel () {
            this.TargetRosUpdatevisible = false
        },
        handleDelete (record) {
            const requestData = {
                ID: record.ID,
                ddns: record.ddns,
                target: record.ip + ':' + record.port,
                service: record.service
            }
            if (record.service === 'PPTP') {
                Modal.confirm({
                    title: `确定要删除 ${record.ip}:${record.port} 吗？`,
                    icon: 'info-circle',
                    content: `注: 删除目标会自动删除代理池以及ROS节点中关联的相关配置`,
                    onOk: () => {
                        return new Promise((resolve, reject) => {
                            TargetDelete(requestData)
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
            } else {
                TargetDelete(requestData)
                .then(response => {
                    this.$nextTick(() => {
                        setTimeout(() => {
                            if (this.$refs.table) {
                                this.$refs.table.refresh(false) // refresh() 不传参默认值 false 不刷新到分页第一页
                            }
                        }, 500)
                    })
                    if (response.status === 0) {
                        this.$message.success(response.message)
                    } else {
                        this.$message.error(response.message)
                    }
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
}
</script>

<style>
.ant-dropdown-menu-item-disabled a {
    color: rgba(0, 0, 0, 0.25);
    cursor: not-allowed;
}
</style>
