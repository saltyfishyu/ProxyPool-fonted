<template>
    <a-modal
      title="ROS信息修改"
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
                <a-input v-decorator="['ddns']" disabled />
            </a-form-item>
            <a-form-item label="IP">
                <a-input v-decorator="['ip']" disabled />
            </a-form-item>
            <a-form-item label="端口">
                <a-input v-decorator="['port']" disabled />
            </a-form-item>
            <a-form-item label="服务">
                <a-input v-decorator="['service']" disabled />
            </a-form-item>
            <a-form-item label="PPTP用户名" help="提交表单自动探测PPTP连接是否可连接后同步ROS">
                <a-input v-decorator="['user']"/>
            </a-form-item>
            <a-form-item label="PPTP密码" help="提交表单自动探测PPTP连接是否可连接后同步ROS">
                <a-input v-decorator="['pass']"/>
            </a-form-item>
            <a-form-item label="ROS节点">
                <a-input v-decorator="['server']" disabled/>
            </a-form-item>
            <a-form-item label="路由表编号">
                <a-input v-decorator="['rnum']" disabled/>
            </a-form-item>
            <a-form-item label="PPTP编号">
                <a-input v-decorator="['pptpoutnum']" disabled/>
            </a-form-item>
        </a-form>
      </a-spin>
    </a-modal>
  </template>

<script>
import pick from 'lodash.pick'

// 表单字段
const fields = ['ID', 'ddns', 'ip', 'port', 'service', 'rnum', 'pptpoutnum', 'server', 'user', 'pass']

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
