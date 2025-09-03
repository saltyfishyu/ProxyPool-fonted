<template>
    <a-modal
      title="漏洞利用"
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
            <a-form-item label="名称">
                <a-input v-decorator="['name']" disabled/>
            </a-form-item>
            <a-form-item label="命名">
                <a-input v-decorator="['filename']" disabled/>
            </a-form-item>
            <a-form-item label="链接" help="带http://协议">
                <a-input v-decorator="['url', {rules: [{required: true, message: '请输入链接'}]}]" />
            </a-form-item>
            <a-form-item label="是否命中指纹" help="是否需要命中影响产品产品才会进行漏洞利用, YES: 需要命中指纹 NO: 不需要命中指纹">
                <a-switch
                    v-decorator="['isfingerdetection', {  valuePropName: 'checked', initialValue: true }]"
                    checked-children="YES"
                    un-checked-children="NO"
                ></a-switch>
            </a-form-item>
        </a-form>
      </a-spin>
    </a-modal>
  </template>

<script>
import pick from 'lodash.pick'

// 表单字段
const fields = ['ID', 'name', 'filename', 'url', 'isfingerdetection']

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
