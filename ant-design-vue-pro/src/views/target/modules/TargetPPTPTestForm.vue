<template>
    <a-modal
      title="PPTP服务探测"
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
            <a-form-item label="DDNS">
                <a-input v-decorator="['ddns', { initialValue: null }]" disabled />
            </a-form-item>
            <a-form-item label="IP">
                <a-input v-decorator="['ip', { initialValue: null }]" disabled />
            </a-form-item>
            <a-form-item label="端口">
                <a-input v-decorator="['port', { initialValue: 0 }]" disabled />
            </a-form-item>
            <a-form-item label="服务">
                <a-input v-decorator="['service', { initialValue: null }]" disabled />
            </a-form-item>
            <a-form-item label="PPTP用户名">
                <a-input v-decorator="['user', {rules: [{required: true, message: '请输入PPTP用户名'}]}]" />
            </a-form-item>
            <a-form-item label="PPTP密码">
                <a-input v-decorator="['pass', {rules: [{required: true, message: '请输入PPTP密码'}]}]" />
            </a-form-item>
        </a-form>
      </a-spin>
    </a-modal>
  </template>

<script>
import pick from 'lodash.pick'

// 表单字段
const fields = ['ID', 'ddns', 'ip', 'port', 'service', 'user', 'pass']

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
            form: this.$form.createForm(this)
        }
    },
    created () {
        // 防止表单未注册
        fields.forEach(v => this.form.getFieldDecorator(v))

        // 当 model 发生改变时，为表单设置值
        this.$watch('model', () => {
            this.model && this.form.setFieldsValue(pick(this.model, fields))
        })
    }
}
</script>
