<template>
    <v-app-bar>
        <v-container>
            <v-row>
                <v-col class="d-flex justify-start">test
                    <div v-if="userRole==='ADMIN'">
                        <v-btn :to="'/member/list'">회원관리</v-btn>
                        <v-btn :to="'/product/manage'">상품관리</v-btn>
                        <v-btn :to="'/order/list'">실시간주문건수</v-btn>
                    </div>
                </v-col>
                <v-col class="text-center" >
                    <v-btn :to="'/'">my shop</v-btn></v-col>
                <v-col class="d-flex justify-end">
                        <v-btn v-if="isLogined" :to="'/order/cart'">장바구니 {{ totalQuantity }}</v-btn>
                        <v-btn v-if="isLogined" :to="'/product/list'">상품목록</v-btn>
                        <v-btn v-if="isLogined" :to="'/member/mypage'">마이페이지</v-btn>
                        <v-btn v-if="!isLogined" :to="'/member/create'">회원가입</v-btn>
                        <v-btn v-if="!isLogined" :to="'/member/login'">로그인</v-btn>
                        <v-btn v-if="isLogined" @click="doLogout()">로그아웃</v-btn>
                </v-col>
            </v-row>
        </v-container>
    </v-app-bar>
    Header요소
</template>
<script>
import { jwtDecode } from 'jwt-decode';
import { cartStore } from './store/cart';

export default{
    data(){
        return{
            userRole: null,
            isLogined: null,
        }
    },
    computed:{
        totalQuantity(){
            const store = cartStore();
            return store.getTotalQuantity;
        }
    },

    methods:{
        doLogout(){
            localStorage.clear();
            this.isLogined=false;
            this.userRole=null;
            this.$router.push("/");
        },
        sseConnect(){
            console.log("connect요청 시작");
            const
        },
    },
    created(){
        const accessToken = localStorage.getItem("accessToken");
        if(accessToken){
            const payload = jwtDecode(accessToken);
            this.userRole = payload.role;
            // console.log(payload);
            this.isLogined = true;
        }
        if(this.userRole==='ADMIN'){
            this.sseConnect();
        }
    },
}
</script>