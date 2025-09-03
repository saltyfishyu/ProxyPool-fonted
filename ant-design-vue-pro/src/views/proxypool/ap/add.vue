<template>
  <!-- hidden PageHeaderWrapper title demo -->
  <page-header-wrapper :title="false">
    <a-card :body-style="{padding: '24px 32px'}" :bordered="false">
      <a-form @submit="handleSubmit" :form="form">
        <a-form-item
          label="代理池资产"
          :labelCol="{lg: {span: 7}, sm: {span: 7}}"
          :wrapperCol="{lg: {span: 10}, sm: {span: 17} }"
          help="输入Socks5用户名密码自动探测是否存活">
          <a-textarea
            rows="5"
            :placeholder="`请输入代理池资产, 每条数据用,或换行分割\n示例如下:\n127.0.0.1:70\n127.0.0.1:80,127.0.0.1:90-100\nsocks5://test:test@192.168.1.1:80`"
            v-decorator="[
              'data',
              {rules: [{ required: true, message: '请输入要添加的资产' }]}
            ]" />
        </a-form-item>
        <a-form-item
          label="Socks5用户名"
          :labelCol="{lg: {span: 7}, sm: {span: 7}}"
          :wrapperCol="{lg: {span: 10}, sm: {span: 17} }"
          help="Socks5用户名非必需">
          <a-input
            style="width: 200px;"
            v-decorator="[
              'user',
              {rules: [{ required: false }]}
            ]" />
        </a-form-item>
        <a-form-item
          label="Socks5密码"
          :labelCol="{lg: {span: 7}, sm: {span: 7}}"
          :wrapperCol="{lg: {span: 10}, sm: {span: 17} }"
          help="Socks5密码非必需">
          <a-input
            style="width: 200px;"
            v-decorator="[
              'pass',
              {rules: [{ required: false }]}
            ]" />
        </a-form-item>
        <a-form-item
          :wrapperCol="{ span: 24 }"
          style="text-align: center"
        >
          <a-button htmlType="submit" type="primary">{{ $t('form.basic-form.form.submit') }}</a-button>
          <a-button style="margin-left: 8px" @click="handleReset">重置</a-button>
        </a-form-item>
      </a-form>
    </a-card>
  </page-header-wrapper>
</template>

<script>

import { ProxyPoolAdd } from '@/api/proxypool'

export default {
  data () {
    return {
      form: this.$form.createForm(this)
    }
  },
  methods: {
    // handler
    handleSubmit (e) {
      e.preventDefault()
      this.form.validateFields((err, values) => {
        if (!err) {
          ProxyPoolAdd(values)
          .then(response => {
            var status = response.status
            var msg = response.message
            if (status === 0) {
              this.$message.success(msg)
              this.handleReset()
            } else if (status === 1) {
              this.$message.error(msg)
              this.handleReset()
            }
          })
        }
      })
    },
    // 重置表单
    handleReset () {
      this.form.resetFields()
    }
  }
}
</script>
