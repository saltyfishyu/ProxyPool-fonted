<template>
    <div>
        <v-chart :forceFit="true" :height="height" :data="dataSource" :scale="scale" :padding="[20, 50, 50, 30]">
            <v-tooltip :shared="true"/>
            <v-interval
                position="type*value"
                opacity="1"
                :label="labelInterval"
            >
            </v-interval>
            <v-axis
                dataKey="type"
                :label="label"
                :tickLine="tickLine"
            />
            <v-axis
                dataKey="value"
                :label="null"
                :title="title"
            />
            <v-guide
                type='dataMarker'
                :top="true"
                :style="style"
                lineLength="30"
            />
        </v-chart>
    </div>
</template>

<script>

const scale = [{
    dataKey: 'value',
    tickCount: 5,
    alias: '总数'
}]

const label = {
  textStyle: {
    fill: 'black'
  }
}

const tickLine = {
  alignWithLabel: false,
  length: 0
}

const title = {
  offset: 70
}

const style = {
  text: {
    fontSize: 13
  }
}

const labelInterval = ['value', {
    useHtml: true,
    htmlTemplate: function htmlTemplate (text, item) {
        var a = item.point
        a.percent = String(Math.round(a.percent * 100)) + '%'
        return '<span class="g2-label-item"><p class="g2-label-item-percent">' + a.percent + '</p></div>'
    }
}]

export default {
    props: {
        dataSource: {
            type: Array,
            required: true
        }
    },
    data () {
        return {
            scale,
            height: 250,
            label,
            tickLine,
            title,
            style,
            labelInterval
        }
    }
}
</script>
