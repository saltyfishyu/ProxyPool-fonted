<template>
    <a-modal
      title="修改POC详情"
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
            <a-form-item label="名称" help="示例: D-Link信息泄露漏洞">
                <a-input v-decorator="['name', {rules: [{required: true, message: '请输入POC名称'}]}]" />
            </a-form-item>
            <a-form-item label="命名" help="示例: poc-yaml-D-Link-information-leak">
                <a-input v-decorator="['filename']" disabled/>
            </a-form-item>
            <a-form-item label="影响产品" help="输入内容进行后台搜索">
                <a-select
                    v-decorator="[ 'product', {rules: [{ required: true, message: '请选择影响产品'}]} ]"
                    :max-tag-count=5
                    mode="multiple"
                    show-search
                    :default-active-first-option="false"
                    :show-arrow="false"
                    :filter-option="false"
                    :not-found-content="null"
                    :options="productdata"
                    @search="handleSearch"
                >
                    <a-select-option v-for="item in productdata" :key="item.ID" :value="item.ID">
                        {{ item.product }}
                    </a-select-option>
                </a-select>
            </a-form-item>
            <a-form-item label="详情">
                <a-textarea
                    rows="10"
                    :placeholder='`name: poc-yaml-D-Link-information-leak\ndescription: "信息泄漏"\nmethod: GET\npath:\n\t- /test\nexpression:\n\tstatus: 200\n\tbody_all:\n\t- "test"`'
                    v-decorator="[
                    'data',
                    {rules: [{ required: true, message: '请输入POC详情' }]}
                    ]"
                />
            </a-form-item>
        </a-form>
      </a-spin>
    </a-modal>
  </template>

<script>
import pick from 'lodash.pick'
import { FingerDBSearch } from '@/api/fingerdb'

// 表单字段
const fields = ['ID', 'name', 'filename', 'product', 'data']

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
                return FingerDBSearch(requestParameters)
                .then(res => {
                    const result = res.result
                    const data = []
                    if (Array.isArray(result)) {
                        result.forEach(record => {
                            data.push({
                                value: record.ID,
                                label: record.product
                            })
                        })
                    }
                    this.productdata = data
                    // productdata 去重复
                    this.productdata = this.productdata.filter(item => !this.form.getFieldValue('product').includes(item.label))
                })
            },
            productdata: []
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
