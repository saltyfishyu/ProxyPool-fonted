<template>
  <div>
    <v-chart :forceFit="true" height="645" :padding="padding" :scale="scale">
      <v-tooltip :showTitle="false" />
      <v-legend data-key="trend" position="left" />
      <v-view :data="geoData" :scale="scale">
        <v-polygon :position="view1Opts.position" :vStyle="view1Opts.style" :tooltip="view1Opts.tooltip" />
      </v-view>
      <v-view :data="mapData" :scale="userDataScale">
        <v-polygon :position="view2Opts.position" :opacity="view2Opts.opacity" :color="view2Opts.color" :animate="view2Opts.animate" :tooltip="view2Opts.tooltip" />
      </v-view>
    </v-chart>
  </div>
</template>

<script>
import worldJSON from '@/assets/worldGeo.json'
import { ProxyPoolProxyMap } from '@/api/dashboard'

const DataSet = require('@antv/data-set')

const scale = [{
  dataKey: 'longitude',
  sync: true
}, {
  dataKey: 'latitude',
  sync: true
}]

const userDataScale = [{
  dataKey: 'trend',
  alias: '该地区代理数'
}, {
  dataKey: 'name',
  alias: '区域'
}]

const view1Opts = {
  quickType: 'polygon',
  position: 'longitude*latitude',
  style: {
    fill: '#fff',
    stroke: '#ccc',
    lineWidth: 1
  },
  tooltip: false
}

const view2Opts = {
  quickType: 'polygon',
  position: 'longitude*latitude',
  opacity: 'value',
  color: ['trend', [ '#F51D27', '#0A61D7' ]],
  tooltip: 'name*trend',
  animate: {
    leave: {
      animation: 'fadeOut'
    }
  }
}

export default {
  name: 'ProxyMap',
  created () {
    this.fetchProxyPoolProxyMap()
  },
  methods: {
    fetchProxyPoolProxyMap () {
        ProxyPoolProxyMap()
        .then(response => {
            this.ProxyPoolProxyMapData = response.result
            this.processProxyPoolProxyMap()
        })
    },
    processProxyPoolProxyMap () {
      const worldMap = new DataSet.View().source(worldJSON, {
        type: 'GeoJSON'
      })
      const proxyMap = new DataSet.View().source(this.ProxyPoolProxyMapData).transform({
        geoDataView: worldMap,
        field: 'name',
        type: 'geo.region',
        as: ['longitude', 'latitude']
      }).transform({
        type: 'map',
        callback: (obj) => {
          obj.trend = obj.value
          return obj
        }
      })
      this.$data.geoData = worldMap
      this.$data.mapData = proxyMap
    }
  },
  data () {
    return {
      ProxyPoolProxyMapData: [],
      geoData: {},
      mapData: [],
      padding: [20, 20],
      scale,
      userDataScale,
      view1Opts,
      view2Opts
    }
  }
}
</script>
