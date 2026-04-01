import router from './router'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import { Message } from 'element-ui'
import { Route } from 'vue-router/types/router'
import { UserModule } from '@/store/modules/user'
import Cookies from 'js-cookie'

NProgress.configure({ showSpinner: false })

router.beforeEach(async (to: Route, _: Route, next: any) => {
  NProgress.start()
  
  if (Cookies.get('token')) {
    // 已登录，检查用户信息
    if (!UserModule.name) {
      try {
        await UserModule.GetUserInfo()
        next()
      } catch (error) {
        // 获取用户信息失败，清除 token 并跳转登录页
        Cookies.remove('token')
        Cookies.remove('storeId')
        Cookies.remove('userInfo')
        next('/login')
      }
    } else {
      next()
    }
  } else {
    // 未登录
    if (!to.meta.notNeedAuth) {
      next('/login')
    } else {
      next()
    }
  }
})

router.afterEach((to: Route) => {
  NProgress.done()
  document.title = to.meta.title
})