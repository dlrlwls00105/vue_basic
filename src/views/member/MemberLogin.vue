<template>
<v-container>
        <v-row justify="center">
            <v-col cols="6">
                <v-card>
                <v-card-title class="text-h5 text-center">
                    로그인
                </v-card-title>
                <v-card-text>
                    <v-form>
                        <v-text-field label="이메일" name="email" type="email"
                        v-model=email 
                        prepend-icon="mdi-email" />
                        <v-text-field label="비밀번호" name="password" type="password"
                        v-model=password 
                        prepend-icon="mdi-lock" 
                        @keyup.enter="memberLogin"/>
                        <!-- 키보드를 입력했다 떼는순간 처리 -->
                        <v-row>
                            <v-col>
                                <v-btn color="primary" block @click="memberLogin()">로그인</v-btn>
                            </v-col>
                        </v-row>
                    </v-form>
                </v-card-text>
            </v-card>
            </v-col>
        </v-row>
    </v-container>   
</template>
<script>
import axios from 'axios';


export default {
    data(){
        return{

            email: null,
            password: null,

        }
    },
    methods:{
        async memberLogin(){
            try{
                // 객체를 조립하여 axios.post할 경우 json으로 자동형변환
                const data = {email:this.email, password:this.password};
                const result = await axios.post(`${process.env.VUE_APP_API_BASE_URL}/member/doLogin`,data);
                const at = result.data.access_token;
                const rt = result.data.refresh_token;
                localStorage.setItem("accessToken", at);
                localStorage.setItem("refreshToken", rt);
                console.log(result.data);
                // this.$router.push("/");0
                window.location.href="/";
            }catch(e){
                console.log(e.response);
                alert(e.response.data.error_message)
            }
        },
    }
}
</script>