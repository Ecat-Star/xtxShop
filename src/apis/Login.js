import httpInstance from '@/utils/http'
// 请求用户名密码登录
export const LoginService = ({ account, password }) => {
  return httpInstance.post('/login', {
    account,
    password,
  })
}
