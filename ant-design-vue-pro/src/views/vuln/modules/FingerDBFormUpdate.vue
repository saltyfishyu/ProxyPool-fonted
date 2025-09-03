<template>
    <a-modal
      title="修改指纹信息"
      :width="640"
      :visible="visible"
      :confirmLoading="loading"
      @ok="() => { $emit('ok') }"
      @cancel="() => { $emit('cancel') }"
    >
      <a-spin :spinning="loading">
        <a-form :form="form" v-bind="formLayout">
            <a-form-item v-show="false">
                <a-input v-decorator="['ID']"></a-input>
            </a-form-item>
            <a-form-item label="指纹ID">
                <a-input v-decorator="['rule_id']" disabled/>
            </a-form-item>
            <a-form-item label="产品名称">
                <a-input v-decorator="['product', {rules: [{required: true, message: '请输入产品名称'}]}]" />
            </a-form-item>
            <a-form-item label="厂商">
                <a-input v-decorator="['company', {rules: [{required: true, message: '请输入厂商名称'}]}]" />
            </a-form-item>
            <a-form-item label="类别">
                <a-select placeholder="类别" v-decorator="[ 'category', {rules: [{ required: true, message: '请选择产品类别'}]} ]">
                    <a-select-option value="ADSL">ADSL</a-select-option>
                    <a-select-option value="Burglar alarm">Burglar alarm</a-select-option>
                    <a-select-option value="Cameras and Surveillance">Cameras and Surveillance</a-select-option>
                    <a-select-option value="Entrance Guard System">Entrance Guard System</a-select-option>
                    <a-select-option value="Industrial Control">Industrial Control</a-select-option>
                    <a-select-option value="Network Storage">Network Storage</a-select-option>
                    <a-select-option value="Other IoT Device">Other IoT Device</a-select-option>
                    <a-select-option value="Other Network Equipment">Other Network Equipment</a-select-option>
                    <a-select-option value="Router">Router</a-select-option>
                    <a-select-option value="Server">Server</a-select-option>
                    <a-select-option value="Smart Home">Smart Home</a-select-option>
                    <a-select-option value="Switch">Switch</a-select-option>
                    <a-select-option value="Voice Video">Voice Video</a-select-option>
                    <a-select-option value="Wireless Network">Wireless Network</a-select-option>
                </a-select>
            </a-form-item>
            <a-form-item label="父类别">
                <a-select placeholder="父类别" v-decorator="[ 'parent_category', {rules: [{ required: true, message: '请选择产品父类别'}]} ]">
                    <a-select-option value="IoT Device">IoT Device</a-select-option>
                    <a-select-option value="Network Device">Network Device</a-select-option>
                </a-select>
            </a-form-item>
            <a-form-item label="指纹" help="注意指纹中的转义符是否正确">
                <a-input v-decorator="['Condition', {rules: [{required: true, message: '请输入厂商名称'}]}]" />
            </a-form-item>
        </a-form>
      </a-spin>
    </a-modal>
  </template>

<script>
import pick from 'lodash.pick'

// 表单字段
const fields = ['ID', 'rule_id', 'product', 'company', 'category', 'parent_category', 'Condition']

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
