<script>
export default {
    emits: ['user-changed'],
    data() {
        return {
            loginForm: {
                username: '',
                password: ''
            },
            loginLoading: false,
            loginMessage: '',
            currentUser: null
        }
    },
    mounted() {
        this.checkSession()
    },
    methods: {
        async login() {
            if (this.loginLoading) {
                return
            }

            this.loginLoading = true
            this.loginMessage = ''

            try {
                const response = await fetch('/api/auth/login', {
                    method: 'POST',
                    credentials: 'same-origin',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(this.loginForm)
                })

                const data = await response.json()

                if (!response.ok) {
                    this.loginMessage = data.message || '登录失败'
                    return
                }

                this.currentUser = data
                this.$emit('user-changed', data)

                this.loginMessage = '登录成功'
                this.loginForm.password = ''
            } catch (error) {
                this.loginMessage = '请求失败，请检查网络或后端服务'
                console.error(error)
            } finally {
                this.loginLoading = false
            }
        },
        async checkSession() {
            this.loginLoading = true

            try {
                const response = await fetch('/api/auth/me')

                if (response.status === 401) {
                    this.currentUser = null
                    this.$emit('user-changed', null)
                    this.loginMessage = '请先登录'
                    return
                }

                if (!response.ok) {
                    throw new Error('HTTP状态码：' + response.status)
                }

                const user = await response.json()

                this.currentUser = user
                this.$emit('user-changed', user)
                this.loginMessage = '登录状态已恢复'
            } catch (error) {
                this.loginMessage = '无法检查登录状态，请稍后重试'
                console.error(error)
            } finally {
                this.loginLoading = false
            }
        },
        async logout() {
            if (this.loginLoading) {
                return
            }

            this.loginLoading = true
            this.loginMessage = ''

            try {
                const response = await fetch('/api/auth/logout', {
                    method: 'POST'
                })

                if (!response.ok) {
                    this.loginMessage = '退出失败，请重试'
                    return
                }

                this.currentUser = null
                this.$emit('user-changed', null)
                this.loginForm.password = ''
                this.loginMessage = '已退出登录'
            } catch (error) {
                this.loginMessage = '请求失败，请检查网络或后端服务'
                console.error(error)
            } finally {
                this.loginLoading = false
            }
        }
    }
}
</script>

<template>
    <section>
        <h2>用户登录</h2>
        <form @submit.prevent="login">
            <div>
                <label>
                    用户名：
                    <input v-model="loginForm.username" autocomplete="username" :disabled="loginLoading" />
                </label>
            </div>

            <div>
                <label>
                    密码：
                    <input type="password" v-model="loginForm.password" autocomplete="current-password"
                        :disabled="loginLoading" />
                </label>
                <button type="submit" :disabled="loginLoading">
                    {{ loginLoading ? '登录中…' : '登录' }}
                </button>


                <p v-if="loginMessage">{{ loginMessage }}</p>
                <button type="button" v-if="currentUser" @click="logout" :disabled="loginLoading">
                    退出登录
                </button>
                <button type="button" @click="checkSession" :disabled="loginLoading">
                    检查登录状态
                </button>
                <p v-if="currentUser">
                    当前用户：{{ currentUser.username }}
                </p>
            </div>
        </form>
    </section>
</template>