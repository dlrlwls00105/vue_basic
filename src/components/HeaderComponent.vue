<template>
    <v-app-bar>
        <v-container>
            <v-row>
                <v-col class="d-flex justify-start">test
                    <div v-if="userRole==='ADMIN'">
                        <v-btn>회원관리</v-btn>
                        <v-btn>상품관리</v-btn>
                        <v-btn>실시간주문건수</v-btn>
                    </div>
                </v-col>
                <v-col class="text-center">my shop</v-col>
                <v-col class="d-flex justify-end">
                        <v-btn v-if="isLogined">장바구니</v-btn>
                        <v-btn v-if="isLogined">상품목록</v-btn>
                        <v-btn v-if="isLogined">마이페이지</v-btn>
                        <v-btn v-if="!isLogined" :to="'/member/create'">회원가입</v-btn>
                        <v-btn v-if="!isLogined" :to="'/member/login'">로그인</v-btn>
                        <v-btn v-if="isLogined">로그아웃</v-btn>
                </v-col>
            </v-row>
        </v-container>
    </v-app-bar>
    Header요소
</template>
<script>
export default{
    data(){
        return{
            userRole: null,
            isLogined: null
        }
    },
    methods:{
        
    },
    created(){
        console.log("header component created");
    }
}
</script>