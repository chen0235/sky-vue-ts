import Vue from 'vue'
import Router from 'vue-router'
import ElementUI from 'element-ui'
import SvgIcon from 'vue-svgicon'
import VueAreaLinkage from 'vue-area-linkage'
import moment from 'moment'
import * as echarts from 'echarts'

// 样式文件
import '@/styles/element-variables.scss'
import '@/styles/index.scss'
import '@/styles/home.scss'
import '@/styles/newRJWMsystem.scss'
import '@/styles/icon/iconfont.css'
import 'vue-area-linkage/dist/index.css'

import App from '@/App.vue'
import store from '@/store'
import router from '@/router'
import '@/icons/components'
import '@/permission'
import { checkProcessEnv } from '@/utils/common'

// 使用插件
Vue.use(ElementUI)
Vue.use(VueAreaLinkage)
Vue.use(SvgIcon, {
  tagName: 'svg-icon',
  defaultWidth: '1em',
  defaultHeight: '1em'
})

// 全局配置
Vue.config.productionTip = false
Vue.prototype.moment = moment
Vue.prototype.$echarts = echarts
Vue.prototype.$checkProcessEnv = checkProcessEnv

// 路由原型扩展
const routerPush = Router.prototype.push
Router.prototype.push = function push(location) {
  return routerPush.call(this, location).catch(error => error)
}

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')