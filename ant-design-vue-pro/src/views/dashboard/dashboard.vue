<template>
    <div>
        <div class="antd-pro-pages-dashboard-analysis-twoColLayout">
            <a-row :gutter="12">
                <a-col :xl="6" :lg="24" :md="24" :sm="24" :xs="24">
                    <a-card :loading="loading" style="margin-bottom: 12px;">
                        <number-info :total="FingerDBTotal" :sub-total="FingerDBSubTotal">
                            <span slot="subtitle">
                                <span>平台指纹库总数</span>
                            </span>
                        </number-info>
                        <div>
                            <mini-smooth-area :style="{ height: '80px' }" :dataSource="FingerDBData" :scale="FingerDBScale"/>
                        </div>
                    </a-card>

                    <a-card :loading="loading" style="margin-bottom: 12px;">
                        <number-info :total="TargetTotal" :sub-total="TargetSubTotal">
                            <span slot="subtitle">
                                <span>平台目标池总数</span>
                            </span>
                        </number-info>
                        <div>
                            <mini-smooth-area :style="{ height: '80px' }" :dataSource="TargetData" :scale="TargetScale"/>
                        </div>
                    </a-card>

                    <a-card :loading="loading">
                        <h4>目标池一览</h4>
                        <div>
                            <target-bar :dataSource="TargetBarData"/>
                        </div>
                    </a-card>
                </a-col>
                <a-col :xl="6" :lg="24" :md="24" :sm="24" :xs="24">
                    <a-card :loading="loading" style="margin-bottom: 12px;">
                        <number-info :total="VulnDBTotal" :sub-total="VulnDBSubTotal">
                            <span slot="subtitle">
                                <span>平台漏洞库总数</span>
                            </span>
                        </number-info>
                        <div>
                            <mini-smooth-area :style="{ height: '80px' }" :dataSource="VulnDBData" :scale="VulnDBScale"/>
                        </div>
                    </a-card>

                    <a-card :loadidng="loading" style="margin-bottom: 12px;">
                        <number-info :total="ProxyPoolTotal" :sub-total="ProxyPoolSubTotal">
                            <span slot="subtitle">
                                <span>平台代理池总数</span>
                            </span>
                        </number-info>
                        <div>
                            <mini-smooth-area :style="{ height: '80px' }" :dataSource="ProxyPoolData" :scale="ProxyPoolScale"/>
                        </div>
                    </a-card>

                    <a-card :loading="loading">
                        <h4>代理池存活情况</h4>
                        <div>
                            <v-chart :force-fit="true" :height="250" :data="pieData" :scale="pieScale" :padding="[20, 50, 50, 40]">
                                <v-tooltip :showTitle="false" dataKey="item*percent" />
                                <v-axis />
                                <!-- position="right" :offsetX="-140" -->
                                <v-legend dataKey="item"/>
                                <v-pie position="percent" :color="color" :vStyle="pieStyle" :label="labelConfig" />
                                <v-coord type="theta" :radius="0.80" :innerRadius="0.6" />
                            </v-chart>
                        </div>
                    </a-card>
                </a-col>
                <a-col :xl="12" :lg="24" :md="24" :sm="24" :xs="24">
                    <a-card :loading="loading" style="margin-bottom: 12px;">
                        <h4>代理池分布情况</h4>
                        <div>
                            <proxy-map />
                        </div>
                    </a-card>
                </a-col>
            </a-row>
        </div>
    </div>
</template>

<script>

import {
    ChartCard,
    MiniSmoothArea,
    ProxyMap,
    TargetBar
} from '@/components'
import { TargetNumberInfo, TargetMiniSmoothArea, TargetBarData, ProxyPoolNumberInfo, ProxyPoolMiniSmoothArea, ProxyPoolPie, FingerDBNumberInfo, FingerDBMiniSmoothArea, VulnDBNumberInfo, VulnDBMiniSmoothArea } from '@/api/dashboard'
import { NumberInfo } from '@/components/index'

const DataSet = require('@antv/data-set')

const pieScale = [{
    dataKey: 'percent',
    min: 0,
    formatter: '.0%'
}]

const TargetScale = [
{
    dataKey: 'x',
    alias: '时间'
},
{
    dataKey: 'y',
    alias: '当日新增目标数',
    min: 0,
    max: 100
}]

const ProxyPoolScale = [
{
    dataKey: 'x',
    alias: '时间'
},
{
    dataKey: 'y',
    alias: '当日新增代理数',
    min: 0,
    max: 100
}]

const FingerDBScale = [
{
    dataKey: 'x',
    alias: '时间'
},
{
    dataKey: 'y',
    alias: '当日新增指纹数',
    min: 0,
    max: 10
}]

const VulnDBScale = [
{
    dataKey: 'x',
    alias: '时间'
},
{
    dataKey: 'y',
    alias: '当日新增漏洞数',
    min: 0,
    max: 10
}]

export default {
    components: {
        ChartCard,
        MiniSmoothArea,
        NumberInfo,
        ProxyMap,
        TargetBar
    },
    data () {
        return {
            loading: true,
            sourceData: [],
            pieData: null,
            pieScale,
            pieStyle: {
                stroke: '#fff',
                lineWidth: 1
            },
            color: ['item', ['gray', 'green', 'red']],
            labelConfig: ['percent', {
                formatter: (val, item) => {
                    return val
                }
            }],
            TargetTotal: 0,
            TargetSubTotal: 0,
            TargetData: [],
            TargetScale,
            ProxyPoolTotal: 0,
            ProxyPoolSubTotal: 0,
            ProxyPoolData: [],
            ProxyPoolScale,
            TargetBarData: [],
            FingerDBTotal: 0,
            FingerDBSubTotal: 0,
            FingerDBData: [],
            FingerDBScale,
            VulnDBTotal: 0,
            VulnDBSubTotal: 0,
            VulnDBData: [],
            VulnDBScale
        }
    },
    created () {
        this.fetchTargetNumberInfo()
        this.fetchTargetMiniSmoothArea()
        this.fetchTargetBar()
        this.fetchProxyPoolNumberInfo()
        this.fetchProxyPoolMiniSmoothArea()
        this.fetchProxyPoolPie()
        this.fetchFingerDBNumberInfo()
        this.fetchFingerDBMiniSmoothArea()
        this.fetchVulnDBNumberInfo()
        this.fetchVulnDBMiniSmoothArea()
        setTimeout(() => {
            this.loading = !this.loading
        }, 1000)
    },
    methods: {
        fetchTargetNumberInfo () {
            TargetNumberInfo()
            .then(response => {
                this.TargetTotal = response.result.totalCount
                this.TargetSubTotal = response.result.yesterdayCount
            })
        },
        fetchTargetMiniSmoothArea () {
            TargetMiniSmoothArea()
            .then(response => {
                this.TargetData = response.result
            })
        },
        fetchTargetBar () {
            TargetBarData()
            .then(response => {
                this.TargetBarData = response.result
            })
        },
        fetchProxyPoolNumberInfo () {
            ProxyPoolNumberInfo()
            .then(response => {
                this.ProxyPoolTotal = response.result.totalCount
                this.ProxyPoolSubTotal = response.result.yesterdayCount
            })
        },
        fetchProxyPoolMiniSmoothArea () {
            ProxyPoolMiniSmoothArea()
            .then(response => {
                this.ProxyPoolData = response.result
            })
        },
        fetchProxyPoolPie () {
            ProxyPoolPie()
            .then(response => {
                this.sourceData = response.result
                this.processProxyPoolPieData()
            })
            .catch(error => {
                console.error(error)
            })
        },
        processProxyPoolPieData () {
            const dv = new DataSet.View().source(this.sourceData)
            dv.transform({
                type: 'percent',
                field: 'count',
                dimension: 'item',
                as: 'percent'
            })
            this.pieData = dv.rows
        },
        fetchFingerDBNumberInfo () {
            FingerDBNumberInfo()
            .then(response => {
                this.FingerDBTotal = response.result.totalCount
                this.FingerDBSubTotal = response.result.yesterdayCount
            })
        },
        fetchFingerDBMiniSmoothArea () {
            FingerDBMiniSmoothArea()
            .then(response => {
                this.FingerDBData = response.result
            })
        },
        fetchVulnDBNumberInfo () {
            VulnDBNumberInfo()
            .then(response => {
                this.VulnDBTotal = response.result.totalCount
                this.VulnDBSubTotal = response.result.yesterdayCount
            })
        },
        fetchVulnDBMiniSmoothArea () {
            VulnDBMiniSmoothArea()
            .then(response => {
                this.VulnDBData = response.result
            })
        }
    }
}
</script>

<style lang="less" scoped>
.antd-pro-pages-dashboard-analysis-twoColLayout {
    position: relative;
    display: flex;
    display: block;
    flex-flow: row wrap;
}
</style>
