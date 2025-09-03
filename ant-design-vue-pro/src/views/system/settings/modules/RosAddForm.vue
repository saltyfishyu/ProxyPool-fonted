<template>
    <a-modal
      title="新增ROS节点"
      :width="640"
      :visible="visible"
      :confirmLoading="loading"
      @ok="() => { $emit('ok') }"
      @cancel="() => { $emit('cancel') }"
    >
      <a-spin :spinning="loading">
        <a-form :form="form" v-bind="formLayout">
            <a-form-item
                label="ROS节点"
                help="格式: 127.0.0.1:22"
            >
                <a-input v-decorator="['server', {rules: [{required: true, message: '请输入服务器地址:端口'}]}]" />
            </a-form-item>
            <a-form-item label="SSH用户名">
                <a-input v-decorator="['user', {rules: [{required: true, message: '请输入SSH用户名'}]}]" />
            </a-form-item>
            <a-form-item label="SSH密码">
                <a-input v-decorator="['pass', {rules: [{required: true, message: '请输入SSH密码'}]}]" />
            </a-form-item>
            <a-form-item label="Socks5用户名">
                <a-input v-decorator="['s5user', {rules: [{required: true, message: '请输入Socks5用户名'}]}]" />
            </a-form-item>
            <a-form-item label="Socks5密码">
                <a-input v-decorator="['s5pass', {rules: [{required: true, message: '请输入Socks5密码'}]}]" />
            </a-form-item>
        </a-form>
      </a-spin>
    </a-modal>
  </template>

<script>
import pick from 'lodash.pick'

// 表单字段
const fields = ['server', 'user', 'pass', 's5user', 's5pass']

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
