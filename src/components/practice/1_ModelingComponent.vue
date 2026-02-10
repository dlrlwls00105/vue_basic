<template>
    <!-- 단방향바인딩 : 변수 -> 화면 -->
   <h1>모델링컴포넌트입니다.{{ language }}</h1>
   <!-- 양방향바인딩 : 변수 -> 화면, 화면 -> 변수, v-model문법사용 -->
   <!-- input값이 바뀌면 변수값도 바뀐다. -->
    <input type="text" v-model="language2">
    <button @click="showValue()">변수확인</button>
</template>
<script>
export default{
    //컴포넌트내에서 사용할 전역에서 사용가능한 변수정의
    data(){//나중에 axios로 데이터를 받아옴
        return{
            language: "java",
            language2: "java",
        }
    },
    // 컴포넌트내에서 사용할 함수(메서드) 정의
    methods:{
        showValue(){
            console.log(this.language2)
        }
    }
}
</script>
<style>

</style>