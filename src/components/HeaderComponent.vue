<template>
    <v-app-bar>
        <v-container>
            <v-row>
                <v-col class="d-flex justify-start">test
                    <div v-if="userRole==='ADMIN'">
                        <v-btn :to="'/member/list'">회원관리</v-btn>
                        <v-btn :to="'/product/manage'">상품관리</v-btn>
                        <v-btn href="/order/list">실시간주문건수{{ liveOrderCount }}</v-btn>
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
import { EventSourcePolyfill } from 'event-source-polyfill';
import axios from 'axios';

export default{
    data(){
        return{
            userRole: null,
            isLogined: null,
            liveOrderCount: 0
        }
    },
    computed:{
        totalQuantity(){
            const store = cartStore();
            return store.getTotalQuantity;
        }
    },
    //라우트이동인경우만 beforeUnmount쪽에 실행 (물리화면을 종료시키는 경우는 제외)
    methods:{
        doLogout(){
            localStorage.clear();
            this.isLogined=false;
            this.userRole=null;
            this.$router.push("/");
        },
        async sseConnect(){
            const token = localStorage.getItem("accessToken");
            const sse = new EventSourcePolyfill(`${process.env.VUE_APP_API_BASE_URL}/sse/connect`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        sse.addEventListener('connect', (event) => {
            console.log(event);
        });
        sse.addEventListener('ordered', (event) => {
            console.log(event);
            this.liveOrderCount++;
        });
        // sse연결해제를 위한 이벤트 설정 쉽지가 않다
        window.addEventListener("beforeunload", this.disconnect);
            // const accessToken = localStorage.getItem("accessToken");
            // // 일반적인 get요청과 다르다?
            // // axios요청이 아니므로 직접 토큰 세팅2.13 2.14
            // const sse = new EventSourcePolyfill(`${process.env.VUE_APP_API_BASE_URL}/sse/connect`,data), 
            // headers: {Authorization:`Bearer ${at}`})
            
            // //
            // sse.addEventListener('connect', (event)=>{
            //     console.log(event);//connect  들어왔다 연결완료
            // });
        },
        async disconnect(){
            await axios.get(`${process.env.VUE_APP_API_BASE_URL}/sse/disconnect`);
        }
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