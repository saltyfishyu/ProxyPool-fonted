<template>
    <a-modal
      title="代理池联动"
      :width="640"
      :visible="visible"
      :confirmLoading="loading"
      @ok="() => { $emit('ok') }"
      @cancel="() => { $emit('cancel') }"
    >
      <a-spin :spinning="loading">
        <a-form :form="form" v-bind="formLayout">
            <a-form-item v-show="false">
                <a-input v-decorator="['ID']" />
            </a-form-item>
            <a-form-item label="PPTP端">
                <a-select placeholder="服务端" v-decorator="['pptpserver', { rules: [{required: true, message: '请选择服务端'}]}]">
                    <a-select-option v-if="model && model.ip" :value="model.ip">{{ model.ip }}</a-select-option>
                    <a-select-option v-if="model && model.ddns" :value="model.ddns">{{ model.ddns }}</a-select-option>
                </a-select>
            </a-form-item>
            <a-form-item label="端口">
                <a-input v-decorator="['port', { initialValue: 0 }]" disabled />
            </a-form-item>
            <a-form-item label="服务">
                <a-input v-decorator="['service', { initialValue: null }]" disabled />
            </a-form-item>
            <a-form-item label="PPTP用户名">
                <a-input v-decorator="['user', { initialValue: null }]" disabled />
            </a-form-item>
            <a-form-item label="PPTP密码">
                <a-input v-decorator="['pass', { initialValue: null }]" disabled />
            </a-form-item>
            <a-form-item label="ROS节点" help="选择ROS节点自动获取Socks5用户密码">
                <a-select
                    v-decorator="[ 'server', {rules: [{ required: true, message: '请选择ROS节点'}]} ]"
                    @focus="loadRosData"
                    @change="handleChange"
                    :loading="rosloading"
                >
                    <a-select-option
                        v-for="item in rosdata"
                        :key="item.server"
                        :value="item.server"
                        :disabled="item.routecount > 1500"
                    >
                        {{ item.server }} ({{ item.routecount }}/1500)
                    </a-select-option>
                </a-select>
            </a-form-item>
            <a-form-item label="Socks5用户名" help="输入Socks5用户名+密码自动探活">
                <a-input v-decorator="['s5user', {rules: [{ required: false }]}]"/>
            </a-form-item>
            <a-form-item label="Socks5密码" help="输入Socks5用户名+密码自动探活">
                <a-input v-decorator="['s5pass', {rules: [{ required: false }]}]" />
            </a-form-item>
        </a-form>
      </a-spin>
    </a-modal>
  </template>

<script>
import pick from 'lodash.pick'
import { TargetPPTPRosAll, Socks5InfoFromRos } from '@/api/target'

// 表单字段
const fields = ['ID', 'server', 'ip', 'port', 'service', 'user', 'pass', 'server', 's5user', 's5pass']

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
            rosdata: [],
            rosloading: false,
            loadRosData: () => {
                this.rosloading = true
                TargetPPTPRosAll().then(res => {
                    if (res.result === null) {
                        this.rosdata = []
                    } else {
                        this.rosdata = res.result
                    }
                    this.rosloading = false
                }).catch(error => {
                    console.error('Failed to fetch ROS data:', error)
                })
            },
            handleChange: parameter => {
                const requestParameters = Object.assign({}, { server: parameter })
                return Socks5InfoFromRos(requestParameters)
                .then(res => {
                    const { s5user, s5pass } = res
                    this.form.setFieldsValue({
                        s5user: s5user,
                        s5pass: s5pass
                    })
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
    }
}
</script>
