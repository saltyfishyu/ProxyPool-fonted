<template>
    <page-header-wrapper :title="false">
        <a-card :bordered="false">
            <div class="table-page-search-wrapper">
                <a-form layout="inline">
                    <a-row :gutter="48">
                        <a-col :md="6" :sm="24">
                            <a-form-item label="资产">
                                <a-input v-model="queryParam.proxy" placeholder="可输入IP或IP:端口"/>
                            </a-form-item>
                        </a-col>
                        <a-col :md="6" :sm="24">
                            <a-form-item label="状态">
                                <a-select v-model="queryParam.status" placeholder="请选择代理状态" default-value="0" allowClear>
                                    <a-select-option value="1">正常</a-select-option>
                                    <a-select-option value="2">异常</a-select-option>
                                </a-select>
                            </a-form-item>
                        </a-col>
                        <a-col :md="6" :sm="24">
                            <a-form-item label="区域">
                                <a-select
                                    v-model="queryParam.region"
                                    placeholder="请选择代理区域"
                                    default-value=""
                                    allowClear
                                    @focus="loadRegionData"
                                    :loading="regionloading"
                                >
                                    <a-select-option
                                        v-for="item in regiondata"
                                        :key="item"
                                        :value="item"
                                    >
                                        {{ item }}
                                    </a-select-option>
                                </a-select>
                            </a-form-item>
                        </a-col>
                        <a-col :md="6" :sm="24">
                            <a-form-item label="代理IP">
                                <a-input v-model="queryParam.proxyip" placeholder="请输入想要搜索的代理IP" />
                            </a-form-item>
                        </a-col>
                        <a-col :md="8" :sm="24">
                            <a-form-item label="Socks5用户名或密码">
                                <a-input v-model="queryParam.userOrpass" placeholder="请输入想要搜索的Socks5用户名或密码" />
                            </a-form-item>
                        </a-col>
                        <a-col :md="24" :sm="24">
                            <span class="table-page-search-submitButtons" :style="{ float: 'right', overflow: 'hidden' } || {} ">
                                <a-button type="primary" @click="$refs.table.refresh(true)">查询</a-button>
                                <a-button style="margin-left: 8px" @click="() => this.queryParam = {}">重置</a-button>
                                <a-button icon="loading-3-quarters" style="margin-left: 8px" @click="handleTestAll">一键测试所有未验证代理存活</a-button>
                                <a-button icon="download" style="margin-left: 8px" @click="handleExportAbnormalNode">一键导出异常节点信息</a-button>
                                <a-button type="danger" icon="download" style="margin-left: 8px" @click="handleExportSocks5">一键导出Socks5</a-button>
                                <a-button type="danger" icon="download" style="margin-left: 8px" @click="handleExportClash">一键导出Clash</a-button>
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
                <span slot="num" slot-scope="text, record">
                    <a-space direction="vertical">
                        <a-tag v-if="record.rnum != null" :bordered="false"> 路由表编号: {{ record.rnum }} </a-tag>
                        <a-tag v-if="record.pptpoutnum != null" :bordered="false"> PPTP编号: {{ record.pptpoutnum }} </a-tag>
                    </a-space>
                </span>
                <span slot="region" slot-scope="text">
                    <ellipsis :length="10" tooltip>{{ text }}</ellipsis>
                </span>
                <span slot="belong" slot-scope="text">
                    <ellipsis :length="15" tooltip>{{ text }}</ellipsis>
                </span>
                <span slot="proxyip" slot-scope="text">
                    <ellipsis :length="20" tooltip>{{ text }}</ellipsis>
                </span>
                <span slot="delaytime" slot-scope="text">
                    {{ text }}ms
                </span>
                <!-- 可编辑列 -->
                <span slot="user" slot-scope="text, record">
                    <div class="editable-container">
                        <span v-if="!record.editableuser"><ellipsis :length="10" tooltip>{{ text }}</ellipsis></span>
                        <a-input size="small" v-else-if="record.editableuser" ref="editableUserInput" v-model="record.user" class="editable-input"/>
                        <a-icon v-if="!record.editableuser" type="edit" @click="handleUpdateUser(record)" class="editable-icon"/>
                        <a-icon v-else-if="record.editableuser" type="check" @click="handleSaveUser(record)" class="editable-icon" />
                    </div>
                </span>
                <span slot="pass" slot-scope="text, record">
                    <div class="editable-container">
                        <span v-if="!record.editablepass"><ellipsis :length="10" tooltip>{{ text }}</ellipsis></span>
                        <a-input size="small" v-else-if="record.editablepass" ref="editablePassInput" v-model="record.pass" class="editable-input"/>
                        <a-icon v-if="!record.editablepass" type="edit" @click="handleUpdatePass(record)" class="editable-icon"/>
                        <a-icon v-else-if="record.editablepass" type="check" @click="handleSavePass(record)" class="editable-icon" />
                    </div>
                </span>
                <span slot="status" slot-scope="text" style="display: flex; justify-content: center; align-items: center;">
                    <a-badge :status="text | statusTypeFilter" />
                </span>
                <span slot="action" slot-scope="text, record">
                    <a @click="handleTest(record)"><a-icon type="reload"></a-icon></a>
                    <a-divider type="vertical" />
                    <a-dropdown>
                        <a-menu slot="overlay">
                            <a-menu-item><a @click="handleTest(record)">验证存活</a></a-menu-item>
                            <a-menu-item><a @click="copyToClipboardProxyChains(record)">一键复制</a></a-menu-item>
                            <a-menu-item><a @click="handleDelete(record)">删除</a></a-menu-item>
                        </a-menu>
                        <a><a-icon type="ellipsis"/></a>
                    </a-dropdown>
                </span>
            </s-table>
        </a-card>
    </page-header-wrapper>
</template>

<script>

import { STable, Ellipsis } from '@/components'
import { getProxyPoolList, ProxyPoolRegionAll, ProxyPoolTest, ProxyPoolTestAll, ProxyPoolDelete, ProxyPoolUpdate, ProxyPoolExportClash, ProxyPoolExportSocks5, ProxyPoolExportAbnormalNode } from '@/api/proxypool'
import Clipboard from 'clipboard'
import { Modal } from 'ant-design-vue'

const columns = [
    /*
    {
        title: '#',
        scopedSlots: { customRender: 'serial' }
    },
    */
    {
        title: '编号详情',
        dataIndex: 'num',
        scopedSlots: { customRender: 'num' },
        width: 100
    },
    {
        title: 'IP',
        dataIndex: 'ip'
    },
    {
        title: '端口',
        dataIndex: 'port'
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
        title: '代理IP',
        dataIndex: 'proxyip',
        scopedSlots: { customRender: 'proxyip' }
    },
    {
        title: 'Socks5用户名',
        dataIndex: 'user',
        scopedSlots: { customRender: 'user' }
    },
    {
        title: 'Socks5密码',
        dataIndex: 'pass',
        scopedSlots: { customRender: 'pass' }
    },
    {
        title: '状态',
        dataIndex: 'status',
        scopedSlots: { customRender: 'status' },
        width: 70
    },
    {
        title: '响应速度',
        dataIndex: 'delaytime',
        scopedSlots: { customRender: 'delaytime' },
        sorter: true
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
        Ellipsis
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
                return getProxyPoolList(requestParameters)
                .then(res => {
                    if (res.result.data === null) {
                        res.result.data = []
                        return res.result
                    }
                    const data = res.result.data
                    if (Array.isArray(data)) {
                        data.forEach(record => {
                            // 解析serviceinfo字符串
                            const numParts = record.num.split(',')
                            // 遍历解析后的部分并分配给相应的属性
                            numParts.forEach(part => {
                                const [key, value] = part.split(':')
                                if (key && value) {
                                    record[key.trim()] = value.trim()
                                }
                            })
                            record.editableuser = false
                            record.editablepass = false
                        })
                    }
                    res.result.data = data
                    return res.result
                })
            },
            regiondata: [],
            regionloading: false,
            loadRegionData: () => {
                this.regionloading = true
                return ProxyPoolRegionAll()
                .then(res => {
                    if (res.result === null) {
                        this.regiondata = []
                    }
                    this.regiondata = res.result
                    this.regionloading = false
                })
            }
        }
    },
    filters: {
        statusTypeFilter (type) {
            return statusMap[type].status
        }
    },
    methods: {
        handleTest (record) {
            this.$message.info(<span>验证存活需要一点时间 <br/>注: 平台每12个小时会全部探活一次</span>)
            const requestData = {
                ID: record.ID,
                proxy: record.ip + ':' + record.port,
                user: record.user,
                pass: record.pass
            }
            ProxyPoolTest(requestData)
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
        handleTestAll () {
            ProxyPoolTestAll().then(response => {
                this.$message.success('探活任务已启动')
            })
        },
        handleUpdateUser (record) {
            record.editableuser = true
        },
        handleSaveUser (record) {
            // 在这里处理保存逻辑
            const requestData = {
                ID: record.ID,
                proxy: record.ip + ':' + record.port,
                user: record.user,
                pass: record.pass
            }
            ProxyPoolUpdate(requestData)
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
        handleUpdatePass (record) {
            record.editablepass = true
        },
        handleSavePass (record) {
            // 在这里处理保存逻辑
            const requestData = {
                ID: record.ID,
                proxy: record.ip + ':' + record.port,
                user: record.user,
                pass: record.pass
            }
            ProxyPoolUpdate(requestData)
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
        copyToClipboardProxyChains (record) {
            const clipboard = new Clipboard('button', {
                // text: () => 'socks5 ' + record.ip + ' ' + record.port + ' ' + record.user + ' ' + record.pass
                text: () => 'socks5://' + record.user + ':' + record.pass + '@' + record.ip + ':' + record.port
            })

            clipboard.on('success', (e) => {
                this.$message.success('复制成功')
                clipboard.destroy()
            })

            clipboard.on('error', (e) => {
                this.$message.error('复制失败')
                clipboard.destroy()
            })

            // 触发点击事件，执行复制操作
            const button = document.querySelector('button')
            button.click()
        },
        handleDelete (record) {
            const requestData = {
                ID: record.ID,
                proxy: record.ip + ':' + record.port,
                user: record.user,
                pass: record.pass
            }
            Modal.confirm({
                title: `确定要删除 ${record.ip}:${record.port} 吗？`,
                icon: 'info-circle',
                content: `注: 删除目标会自动删除ROS节点中关联的相关配置(存在编号的情况下)`,
                onOk: () => {
                    return new Promise((resolve, reject) => {
                        ProxyPoolDelete(requestData)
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
        },
        ExceldataURLtoBlob (dataurl) {
            var bstr = window.atob(dataurl)
            var n = bstr.length
            var u8arr = new Uint8Array(n)
            while (n--) {
                u8arr[n] = bstr.charCodeAt(n)
            }
            return new Blob([u8arr], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })
        },
        handleExportAbnormalNode () {
            ProxyPoolExportAbnormalNode()
            .then(response => {
                const blob = this.ExceldataURLtoBlob(response.data)
                const elink = document.createElement('a')
                elink.download = '异常节点信息_' + response.time + '.xlsx'
                elink.style.display = 'none'
                elink.href = URL.createObjectURL(blob)
                document.body.appendChild(elink)
                elink.click()
                URL.revokeObjectURL(elink.href)
                document.body.removeChild(elink)
            })
            .catch(err => {
                console.log(err)
            })
        },
        handleExportSocks5 () {
            const requestParameters = Object.assign({}, this.queryParam)
            ProxyPoolExportSocks5(requestParameters)
            .then(response => {
                const blob = new Blob([response], {
                    type: 'text/plain' // 这里需要根据不同的文件格式写不同的参数
                })

                const eLink = document.createElement('a')
                eLink.download = 'ap_socks5.txt' // 这里需要自己给下载的文件命名
                eLink.style.display = 'none'
                eLink.href = URL.createObjectURL(blob)
                document.body.appendChild(eLink)
                eLink.click()
                URL.revokeObjectURL(eLink.href)
                document.body.removeChild(eLink)
            })
            .catch(err => {
                console.log(err)
            })
        },
        handleExportClash () {
            const requestParameters = Object.assign({}, this.queryParam)
            ProxyPoolExportClash(requestParameters)
            .then(response => {
                const blob = new Blob([response], {
                    type: 'text/plain' // 这里需要根据不同的文件格式写不同的参数
                })

                const eLink = document.createElement('a')
                eLink.download = 'clash.yaml' // 这里需要自己给下载的文件命名
                eLink.style.display = 'none'
                eLink.href = URL.createObjectURL(blob)
                document.body.appendChild(eLink)
                eLink.click()
                URL.revokeObjectURL(eLink.href)
                document.body.removeChild(eLink)
            })
            .catch(err => {
                console.log(err)
            })
        }
    }
}
</script>

<style scoped>
.editable-container {
  display: flex;
  align-items: center;
  width: 100%; /* 设定宽度为100% */
}

.editable-input {
  flex: 1;
  max-width: calc(100% - 40%); /* 调整输入框宽度 */
  margin: -5px 0;
}

.editable-icon {
  cursor: pointer;
  color: #1890ff;
  margin-left: 6px;
}
</style>
