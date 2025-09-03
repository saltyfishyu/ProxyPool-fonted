<template>
    <a-modal
      title="Socks5账号密码管理"
      :width="800"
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
            <a-form-item label="Socks5用户名">
                <a-input v-decorator="['user']" disabled/>
            </a-form-item>
            <a-form-item label="Socks5密码">
                <a-input v-decorator="['pass']" disabled/>
            </a-form-item>
            <a-form-item label="关联资产">
                <a-input v-decorator="['relatedproxycount']" disabled/>
                <div class="scrollable-list">
                    <a-list
                        size="small"
                        :data-source="data"
                        bordered
                    >
                        <a-list-item slot="renderItem" slot-scope="item">
                            <span>{{ item }}</span>
                        </a-list-item>
                    </a-list>
                </div>
            </a-form-item>
            <a-form-item label="修改后用户名">
                <a-input v-decorator="['newuser', {rules: [{ required: false }]}]"></a-input>
            </a-form-item>
            <a-form-item label="修改后用户名">
                <a-input v-decorator="['newpass', {rules: [{ required: false }]}]"></a-input>
            </a-form-item>
            <a-form-item label="是否需要修改所有关联资产">
                <a-switch
                    v-decorator="['relatedproxyischangeall', { valuePropName: 'checked', initialValue: false }]"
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
import { Socks5PasswdRelatedAll } from '@/api/ss5passwd'

// 表单字段
const fields = ['ID', 'user', 'pass', 'relatedproxycount', 'newuser', 'newpass', 'relatedproxyischangeall']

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
    components: {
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
            data: []
        }
    },
    created () {
        // 防止表单未注册
        fields.forEach(v => this.form.getFieldDecorator(v))

        // 当 model 发生改变时，为表单设置值
        this.$watch('model', () => {
            this.model && this.form.setFieldsValue(pick(this.model, fields))
            // 给a-list赋值
            const requestData = {
                ID: this.model.ID,
                user: this.model.user,
                relatedproxycount: this.model.relatedproxycount
            }
            Socks5PasswdRelatedAll(requestData)
            .then(res => {
                if (res === null) {
                    this.data = []
                } else {
                    this.data = res
                }
            })
        })
    },
    methods: {
    }
}
</script>

<style>
.scrollable-list {
  max-height: 300px; /* 设置最大高度 */
  overflow-y: auto; /* 启用垂直滚动条 */
}
</style>
