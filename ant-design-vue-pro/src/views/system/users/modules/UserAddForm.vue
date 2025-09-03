<template>
    <a-modal
      title="新增用户"
      :width="640"
      :visible="visible"
      :confirmLoading="loading"
      @ok="() => { $emit('ok') }"
      @cancel="() => { $emit('cancel') }"
    >
      <a-spin :spinning="loading">
        <a-form :form="form" v-bind="formLayout">
            <a-form-item label="昵称">
                <a-input v-decorator="['name', {rules: [{required: true, message: '请输入昵称'}]}]"></a-input>
            </a-form-item>
            <a-form-item label="用户名" help="此处为用户登录的使用的用户名, 密码为随机生成8位字母+数字组合">
                <a-input v-decorator="['user', {rules: [{required: true, message: '请输入用户名'}]}]" />
            </a-form-item>
            <a-form-item label="角色">
                <a-select v-decorator="[ 'role', {rules: [{required: true, message: '请选择该用户角色'}]}]" style="width: 100px">
                    <a-select-option value="user">普通用户</a-select-option>
                </a-select>
            </a-form-item>
            <a-form-item label="限制资源数量" help="限制每天代理池资源分配的数量, 比如输入1000则每天只能分配到1000个存活代理">
                <a-input-number v-decorator="['limitresourcecount', {rules: [{required: true, message: '请输入该用户限制资源数量'}]}]" :min="0" :max="1000" />
            </a-form-item>
        </a-form>
      </a-spin>
    </a-modal>
  </template>

<script>
import pick from 'lodash.pick'

// 表单字段
const fields = ['name', 'user', 'role', 'limitresourcecount']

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
            rosdata: []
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
