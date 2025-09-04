import { login, logout, getInfo, socialLogin } from '@/api/login'
import { getToken, setToken, removeToken } from '@/utils/auth'
import cache from '@/plugins/cache'
import defAva from '@/assets/images/profile.jpg'

const useUserStore = defineStore(
  'user',
  {
    state: () => ({
      token: getToken(),
      id: '',
      name: '',
      avatar: '',
      roles: [],
      permissions: []
    }),
    actions: {
      // 登录
      login(userInfo) {
        const username = userInfo.username.trim()
        const password = userInfo.password
        const code = userInfo.code
        const uuid = userInfo.uuid
        return new Promise((resolve, reject) => {
          login(username, password, code, uuid).then(res => {
            setToken(res.otherData.token)
            this.token = res.otherData.token
            cache.session.setJSON("appInfo", res.otherData.appinfo)
            resolve()
          }).catch(error => {
            reject(error)
          })
        })
      },
      // 获取用户信息
      getInfo() {
        return new Promise((resolve, reject) => {
          getInfo().then(res => {
            const user = res.otherData.user
            const avatar = (user.avatar == "" || user.avatar == null) ? defAva : import.meta.env.VITE_APP_BASE_API + user.avatar;

            if (res.otherData.roles && res.otherData.roles.length > 0) { // 验证返回的roles是否是一个非空数组
              this.roles = res.otherData.roles
              this.permissions = res.otherData.permissions
            } else {
              this.roles = ['ROLE_DEFAULT']
            }
            this.id = user.userId
            this.name = user.userName
            this.avatar = avatar
            resolve(res)
          }).catch(error => {
            reject(error)
          })
        })
      },
      // 退出系统
      logOut() {
        return new Promise((resolve, reject) => {
          logout(this.token).then(() => {
            this.token = ''
            this.roles = []
            this.permissions = []
            removeToken()
            cache.session.remove("likeBlueprintsList")
            cache.session.remove("appInfo")
            resolve()
          }).catch(error => {
            reject(error)
          })
        })
      },
      // 第三方平台登录
      SocialLogin(userInfo) {
        const code = userInfo.code
        const state = userInfo.state
        const source = userInfo.source
        return new Promise((resolve, reject) => {
          socialLogin(source, code, state).then(res => {
            setToken(res.otherData.token)
            this.token = res.otherData.token
            resolve()
          }).catch(error => {
            reject(error)
          })
        })
      }
    }
  })

export default useUserStore
