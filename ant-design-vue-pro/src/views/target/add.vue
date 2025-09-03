<template>
    <!-- hidden PageHeaderWrapper title demo -->
    <page-header-wrapper :title="false">
        <a-card :body-style="{padding: '24px 32px'}" :bordered="false">
            <a-form
                @submit="handleSubmit"
                :form="form"
                :label-col="{ span: 10 }"
                :wrapper-col="{ span: 14 }"
            >
                <a-form-item label="目标服务类型">
                    <a-select style="width: 300px;" placeholder="目标服务类型" v-decorator="[ 'service', {rules: [{ required: true, message: '目标服务类型'}]} ]">
                        <a-select-option value="PPTP">PPTP</a-select-option>
                        <a-select-option value="HTTP">HTTP</a-select-option>
                    </a-select>
                </a-form-item>
                <a-form-item
                    v-show="form.getFieldValue('service') === 'HTTP'"
                    label="目标"
                    :labelCol="{lg: {span: 10}, sm: {span: 7}}"
                    :wrapperCol="{lg: {span: 14}, sm: {span: 17} }"
                >
                    <a-textarea
                        rows="6"
                        :placeholder="`请输入目标, 每条数据用,或换行分割\n示例如下:\n192.168.1.1,192.168.1.2\n192.168.1.1/24\n192.168.1.1-192.168.1.255\n192.168.1.1:80`"
                        style="width: 500px;"
                        v-decorator="[
                            'ip',
                            {rules: [{ required: true, message: '请输入目标' }]}
                        ]"
                    />
                </a-form-item>
                <a-form-item
                    v-show="form.getFieldValue('service') === 'HTTP'"
                    label="目标端口"
                    :labelCol="{lg: {span: 10}, sm: {span: 7}}"
                    :wrapperCol="{lg: {span: 14}, sm: {span: 17} }"
                >
                    <a-textarea
                        rows="4"
                        :placeholder="`请输入目标的端口, 每条数据用,或换行分割\n示例如下:\n80,443\n80-1000`"
                        style="width: 500px;"
                        v-decorator="[
                        'port',
                        {rules: [{ required: true, message: '请输入目标要扫描的端口' }], initialValue: null}
                        ]"
                    />
                </a-form-item>
                <a-form-item
                    v-show="form.getFieldValue('service') === 'PPTP'"
                    label="目标"
                    :labelCol="{lg: {span: 10}, sm: {span: 7}}"
                    :wrapperCol="{lg: {span: 14}, sm: {span: 17} }"
                    help="注: pptp://类型数据最好放在最后输入"
                >
                    <a-textarea
                        rows="7"
                        :placeholder="`请输入目标, 每条数据用,或换行分割\n示例如下:\n192.168.1.1,192.168.1.2\n192.168.1.1/24\n192.168.1.1-192.168.1.255\nxxx.gonetis.com\npptp://test:test@127.0.0.1:1723`"
                        style="width: 500px;"
                        v-decorator="[
                            'ip',
                            {rules: [{ required: true, message: '请输入目标' }]}
                        ]"
                    />
                </a-form-item>
                <a-form-item
                    v-show="form.getFieldValue('service') === 'PPTP'"
                    label="目标端口"
                    :labelCol="{lg: {span: 10}, sm: {span: 7}}"
                    :wrapperCol="{lg: {span: 14}, sm: {span: 17} }"
                >
                    <a-input
                        style="width: 100px;"
                        v-decorator="[
                        'port',
                        { rules: [{ required: false }], initialValue: '1723' }
                        ]"
                        disabled
                    />
                </a-form-item>
                <a-form-item
                    v-show="form.getFieldValue('service') != null"
                    label="是否进行IP区域探测"
                    :labelCol="{lg: {span: 10}, sm: {span: 7}}"
                    :wrapperCol="{lg: {span: 14}, sm: {span: 17} }"
                >
                    <a-switch
                        v-decorator="['isregionsearch', { valuePropName: 'checked', initialValue: false }]"
                        checked-children="YES"
                        un-checked-children="NO"
                    ></a-switch>
                </a-form-item>
                <a-form-item
                    v-show="form.getFieldValue('service') != null"
                    label="是否进行IP归属探测"
                    :labelCol="{lg: {span: 10}, sm: {span: 7}}"
                    :wrapperCol="{lg: {span: 14}, sm: {span: 17} }"
                    >
                    <a-switch
                        v-decorator="['isbelongsearch', {  valuePropName: 'checked', initialValue: false }]"
                        checked-children="YES"
                        un-checked-children="NO"
                    ></a-switch>
                </a-form-item>
                <a-form-item
                    v-show="form.getFieldValue('service') === 'HTTP'"
                    label="是否进行漏洞检测"
                    :labelCol="{lg: {span: 10}, sm: {span: 7}}"
                    :wrapperCol="{lg: {span: 14}, sm: {span: 17} }"
                    >
                    <a-switch
                        v-decorator="['isvulndetection', {  valuePropName: 'checked', initialValue: false }]"
                        checked-children="YES"
                        un-checked-children="NO"
                    ></a-switch>
                </a-form-item>
                <a-form-item v-show="form.getFieldValue('isvulndetection') === true && form.getFieldValue('service') === 'HTTP'" label="漏洞">
                    <a-select
                        style="width: 500px;"
                        v-decorator="['vuln']"
                        :max-tag-count=5
                        mode="multiple"
                        show-search
                        :default-active-first-option="false"
                        :show-arrow="false"
                        :filter-option="false"
                        :not-found-content="null"
                        :options="vulndata"
                        @search="handleSearch"
                    >
                        <a-select-option v-for="item in vulndata" :key="item.ID" :value="item.ID">
                            {{ item.label }}
                        </a-select-option>
                    </a-select>
                </a-form-item>
                <a-form-item
                    v-show="form.getFieldValue('service') === 'PPTP'"
                    label="PPTP用户名"
                    help="输入PPTP用户名密码自动探测是否可连接"
                >
                    <a-input style="width: 300px;" v-decorator="['pptpuser']"></a-input>
                </a-form-item>
                <a-form-item
                    v-show="form.getFieldValue('service') === 'PPTP'"
                    label="PPTP密码"
                    help="输入PPTP用户名密码自动探测是否可连接"
                >
                    <a-input style="width: 300px;" v-decorator="['pptppass']"></a-input>
                </a-form-item>
                <a-form-item
                    v-show="form.getFieldValue('service') === 'PPTP'"
                    label="是否需要ROS自动联动"
                    help="会自动探测是否可连接后才能联动"
                    :labelCol="{lg: {span: 10}, sm: {span: 7}}"
                    :wrapperCol="{lg: {span: 14}, sm: {span: 17} }"
                >
                    <a-switch
                        v-decorator="['ispptptosocks5', {  valuePropName: 'checked', initialValue: false }]"
                        checked-children="YES"
                        un-checked-children="NO"
                    ></a-switch>
                </a-form-item>
                <a-form-item v-show="form.getFieldValue('ispptptosocks5') === true && form.getFieldValue('service') === 'PPTP'" label="ROS节点">
                    <a-select
                        style="width: 300px;"
                        v-decorator="[ 'server' ]"
                    >
                        <a-select-option v-for="item in rosdata" :key="item.server" :value="item.server" :disabled="item.routecount > 1500">
                            {{ item.server }} ({{ item.routecount }}/1500)
                        </a-select-option>
                    </a-select>
                </a-form-item>
                <a-form-item
                    v-show="form.getFieldValue('service') != null"
                    :wrapperCol="{ span: 24 }"
                    style="text-align: center"
                >
                    <a-button htmlType="submit" type="primary" :loading="loading">提交</a-button>
                    <a-button style="margin-left: 8px" @click="handleReset">重置</a-button>
                </a-form-item>
            </a-form>
      </a-card>
    </page-header-wrapper>
</template>

<script>

import { TargetAdd, TargetPPTPRosAll } from '@/api/target'
import { VulnDBSearch } from '@/api/vulndb'

export default {
    data () {
        return {
            form: this.$form.createForm(this),
            handleSearch: parameter => {
                const requestParameters = Object.assign({}, { name: parameter })
                return VulnDBSearch(requestParameters)
                .then(res => {
                    const result = res.result
                    const data = []
                    if (Array.isArray(result)) {
                        result.forEach(record => {
                            data.push({
                                value: record.ID,
                                label: `${record.name}(${record.filename})`
                            })
                        })
                    }
                    this.vulndata = data
                })
            },
            loading: false,
            vulndata: [],
            rosdata: []
        }
    },
    mounted () {
        TargetPPTPRosAll().then(res => {
            if (res.result === null) {
                this.rosdata = []
            } else {
                this.rosdata = res.result
            }
        }).catch(error => {
            console.error('Failed to fetch ROS data:', error)
        })
    },
    methods: {
        // handler
        handleSubmit (e) {
            e.preventDefault()
            this.loading = true
            this.form.validateFields((err, values) => {
                if (!err) {
                    TargetAdd(values)
                    .then(response => {
                        var status = response.status
                        var msg = response.msg
                        if (status === 0) {
                            this.$message.success(msg)
                            this.handleReset()
                        } else if (status === 1) {
                            this.$message.error(msg)
                            this.handleReset()
                        }
                        this.loading = false
                    })
                }
            })
        },
        // 重置表单
        handleReset () {
            this.form.resetFields()
        }
    }
}
</script>
