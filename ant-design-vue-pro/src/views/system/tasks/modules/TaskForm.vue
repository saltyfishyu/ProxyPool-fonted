<template>
    <a-modal
      title="新增定时任务"
      :width="640"
      :visible="visible"
      :confirmLoading="loading"
      @ok="() => { $emit('ok') }"
      @cancel="() => { $emit('cancel') }"
    >
      <a-spin :spinning="loading">
        <a-form :form="form" v-bind="formLayout">
            <a-form-item label="定时任务类型">
                <a-select placeholder="定时任务类型" v-decorator="[ 'tasktype', {rules: [{ required: true, message: '定时任务类型'}]} ]">
                    <!--<a-select-option value="alive">定时巡航检测目标/代理存活</a-select-option>-->
                    <a-select-option value="spaceengine">空间测绘引擎</a-select-option>
                    <a-select-option value="ros">ROS数据同步</a-select-option>
                    <a-select-option value="fserver">Server代理池信息同步</a-select-option>
                </a-select>
            </a-form-item>
            <a-form-item
                v-show="form.getFieldValue('tasktype') !=null"
                label="定时任务名称"
            >
                <a-input v-decorator="['name', {rules: [{required: true, message: '请输入定时任务名称'}]}]" />
            </a-form-item>
            <a-form-item v-show="form.getFieldValue('tasktype') === 'spaceengine'" label="来源">
                <a-select placeholder="来源" v-decorator="[ 'source' ]">
                    <a-select-option value="fofa">FOFA</a-select-option>
                </a-select>
            </a-form-item>
            <a-form-item
                v-show="form.getFieldValue('tasktype') === 'spaceengine'"
                label="应用名称"
                help="请输入app= 双引号中的内容"
            >
                <a-input v-decorator="['app']" />
            </a-form-item>
            <a-form-item placeholder="要拉取的资产数量" v-show="form.getFieldValue('tasktype') === 'spaceengine'" label="资产数量">
                <a-input-number v-decorator="['num']" :min="1" :max="500" />
            </a-form-item>
            <a-form-item v-show="form.getFieldValue('tasktype') === 'ros'" label="ROS节点">
                <a-select
                    v-decorator="[ 'server' ]"
                    @focus="loadRosData"
                    :loading="rosloading"
                >
                    <a-select-option v-for="item in rosdata" :key="item.server" :value="item.server" :disabled="item.routecount > 1500">
                        {{ item.server }} ({{ item.routecount }}/1500)
                    </a-select-option>
                </a-select>
            </a-form-item>
            <a-form-item v-show="form.getFieldValue('tasktype') !=null" label="定时时间(小时)">
                <a-select placeholder="定时时间(小时)" v-decorator="[ 'roundtime', {rules: [{ required: true, message: '定时时间(小时)'}]} ]">
                    <a-select-option value=24>24</a-select-option>
                    <a-select-option value=48>48</a-select-option>
                </a-select>
            </a-form-item>
            <a-form-item v-show="form.getFieldValue('tasktype') === 'fserver'" label="同步URL" help="示例: http://127.0.0.1">
                <a-input v-decorator="['url']" />
            </a-form-item>
            <a-form-item v-show="form.getFieldValue('tasktype') === 'fserver'" label="同步鉴权Basic-Auth" help="示例: MTIzNDU2Cg==">
                <a-input v-decorator="['authorization']" />
            </a-form-item>
        </a-form>
      </a-spin>
    </a-modal>
  </template>

<script>
import pick from 'lodash.pick'
import { TargetPPTPRosAll } from '@/api/target'

// 表单字段
const fields = ['tasktype', 'source', 'name', 'app', 'num', 'roundtime']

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
            rosdata: [],
            rosloading: false,
            loadRosData: () => {
                this.rosloading = true
                TargetPPTPRosAll().then(res => {
                    if (res.result === null) {
                        this.rosdata = []
                    } else {
                        this.rosdata = res.result
                    }
                    this.rosloading = false
                }).catch(error => {
                    console.error('Failed to fetch ROS data:', error)
                })
            }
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
