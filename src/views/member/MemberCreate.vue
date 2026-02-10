<template>
    <v-container>
        <v-row justify="center">
            <v-col cols="6">
                <v-card>
                <v-card-title class="text-h5 text-center">
                    회원가입
                </v-card-title>
                <v-card-text>
                    <v-form>
                        <v-text-field label="이름" name="name" type="text" 
                        v-model=name placeholder="이름을 입력하시오."/>
                        <v-text-field label="이메일" name="email" type="email"
                        v-model=email />
                        <v-text-field label="비밀번호" name="password" type="password"
                        v-model=password />
                        <v-row>
                            <v-col>
                                <v-btn color="primary" block @click="memberCreate()">등록</v-btn>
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
                name: null,
                email: null,
                password: null,
            }
        },
        methods:{
            async memberCreate(){
                try{
                    // 객체를 조립하여 axios.post할 경우 json으로 자동형변환
                    const data = {name:this.name, email:this.email, password:this.password};
                    const result = await axios.post(`${process.env.VUE_APP_API_BASE_URL}/member/create`,data);
                    console.log(result.data);
                    this.$router.push("/");
                }catch(e){
                    console.log(e.response);
                    alert(e.response.data.error_message)
                }
            },
        },
    }
</script>

<style>

</style>