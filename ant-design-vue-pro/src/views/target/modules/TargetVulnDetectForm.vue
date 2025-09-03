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
                <a-input v-decorator="['ID']" />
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
            <a-form-item label="是否命中指纹" help="是否需要命中影响产品产品才会进行漏洞利用, YES: 需要命中指纹 NO: 不需要命中指纹">
                <a-switch
                    v-decorator="['isfingerdetection', {  valuePropName: 'checked', initialValue: false }]"
                    checked-children="YES"
                    un-checked-children="NO"
                ></a-switch>
            </a-form-item>
            <a-form-item label="漏洞" help="输入内容进行后台搜索">
                    <a-select
                        style="width: 350px;"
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
                        @change="handleChange"
                    >
                        <a-select-option v-for="item in vulndata" :key="item.ID" :value="item.ID">
                            {{ item.label }}
                        </a-select-option>
                    </a-select>
                </a-form-item>
        </a-form>
      </a-spin>
    </a-modal>
  </template>

<script>
import pick from 'lodash.pick'
import { VulnDBSearch } from '@/api/vulndb'

// 表单字段
const fields = ['ID', 'ip', 'port', 'service', 'vuln']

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
            vulndata: []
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
        handleChange () {

        }
    }
}
</script>
