<template>
    <a-modal
        title="下载FRP"
        :width="640"
        :visible="visible"
        @ok="() => { $emit('ok') }"
        @cancel="() => { $emit('cancel') }"
        ok-text="一键复制"
        cancel-text="取消"
    >
        <a-spin :spinning="loading">
            <a-form :form="form" v-bind="formLayout">
                <a-form-item label="主节点">
                    <a-select
                        v-decorator="[ 'url', {rules: [{ required: true, message: '请选择主节点'}], initialValue: null} ]"
                        @change="handleFserverManageChange"
                        default-value=""
                        allowClear
                        @focus="loadFrpInfoAll"
                        :loading="frpinfoloading"
                    >
                        <a-select-option
                            v-for="data in fserver_manage_data"
                            :key="data.url"
                            :value="data.url"
                        >
                            {{ data.url }}
                        </a-select-option>
                    </a-select>
                </a-form-item>
                <a-form-item v-if="url != null && password != null" label="密码">
                    <a-input
                        :disabled="true"
                        v-decorator="[ 'password' , { initialValue: password }]"
                    ></a-input>
                </a-form-item>
                <a-form-item label="文件名">
                    <a-select
                        v-decorator="[ 'filename', {rules: [{ required: true, message: '请选择文件名'}], initialValue: null}]"
                        v-model="filename"
                    >
                        <a-select-option v-for="data in filename_data" :key="data.filename" :value="data.filename">
                            {{ data.filename }}
                        </a-select-option>
                    </a-select>
                </a-form-item>
            </a-form>

            <a-card v-if="url != null && password != null && filename != null">
                <code>nohup mkdir /tmp/.INdb; curl -u :{{ password }} -A O -L {{ url }}{{ filename }} -o /tmp/.INdb/rpc; chmod 755 /tmp/.INdb/rpc; nohup /tmp/.INdb/rpc & rm -rf nohup.out && rm -rf /tmp/.INdb/rpc;</code>
            </a-card>
        </a-spin>
    </a-modal>
</template>

<script>
import pick from 'lodash.pick'
import { FrpDownloadManageInfoList } from '@/api/proxypool_server'

// 表单字段
const fields = ['url', 'password', 'filename']

const filenameData = [
    {
        filename: 'frpc_linux_amd64'
    },
    {
        filename: 'frpc_linux_386'
    },
    {
        filename: 'frpc_windows_386.exe'
    },
    {
        filename: 'frpc_windows_amd64.exe'
    },
    {
        filename: 'frpc_darwin_amd64'
    },
    {
        filename: 'frpc_darwin_arm64'
    },
    {
        filename: 'frpc_freebsd_386'
    },
    {
        filename: 'frpc_freebsd_amd64'
    },
    {
        filename: 'frpc_linux_arm'
    },
    {
        filename: 'frpc_linux_arm64'
    },
    {
        filename: 'frpc_linux_mips'
    },
    {
        filename: 'frpc_linux_mips64'
    },
    {
        filename: 'frpc_linux_mips64le'
    },
    {
        filename: 'frpc_linux_mipsle'
    }
]
export default {
    props: {
        visible: {
            type: Boolean,
            required: true
        },
        loading: {
            type: Boolean,
            default: () => false
        },
        model: {
            type: Object,
            default: () => null
        }
    },
    data () {
        this.formLayout = {
            labelCol: {
                xs: { span: 24 },
                sm: { span: 7 }
            },
            wrapperCol: {
                xs: { span: 24 },
                sm: { span: 13 }
            }
        }
        return {
            form: this.$form.createForm(this),
            fserver_manage_data: null,
            filename_data: filenameData,
            url: null,
            password: null,
            filename: null,
            frpinfoloading: false,
            loadFrpInfoAll: () => {
                this.frpinfoloading = true
                return FrpDownloadManageInfoList()
                .then(res => {
                    this.fserver_manage_data = res.result
                    this.frpinfoloading = false
                })
            }
        }
    },
    created () {
        // 防止表单未注册
        fields.forEach(v => this.form.getFieldDecorator(v))

        // 当 model 发生改变时，为表单设置值
        this.$watch('model', () => {
            this.model && this.form.setFieldsValue(pick(this.model, fields))
        })
    },
    methods: {
        handleFserverManageChange (value, option) {
            const server = this.fserver_manage_data.find(s => s.url === value)
            if (server) {
                this.url = server.url
                this.password = server.password
                this.form.setFieldsValue({
                    'password': server.password
                })
            }
        }
    }
}
</script>
