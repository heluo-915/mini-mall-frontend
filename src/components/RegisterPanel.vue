<script>
export default {
    data() {
        return {
            registerForm: {
                username: '',
                password: ''
            },
            registerLoading: false,
            registerMessage: ''
        }
    },
    methods: {
        async register() {
            if (this.registerLoading) {
                return
            }

            this.registerLoading = true
            this.registerMessage = ''

            try {
                const response = await fetch('/api/auth/register', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(this.registerForm)
                })

                if (!response.ok) {
                    const data = await response.json()
                    this.registerMessage = data.message || '注册失败'
                    return
                }

                this.registerMessage = '注册成功，请使用新账号登录'
                this.registerForm.password = ''
            } catch (error) {
                this.registerMessage = '请求失败，请检查网络或后端服务'
                console.error(error)
            } finally {
                this.registerLoading = false
            }
        }
    }
}
</script>

<template>
    <section>
        <h2>用户注册</h2>
        <form @submit.prevent="register">
            <div>
                <label>
                    用户名：
                    <input v-model="registerForm.username" autocomplete="username" :disabled="registerLoading" />
                </label>
            </div>

            <div>
                <label>
                    密码：
                    <input v-model="registerForm.password" type="password" autocomplete="new-password"
                        :disabled="registerLoading" />
                </label>
            </div>
            <button type="submit" :disabled="registerLoading">
                {{ registerLoading ? '注册中...' : '注册' }}
            </button>
        </form>
        <p v-if="registerMessage">{{ registerMessage }}</p>
    </section>
</template>