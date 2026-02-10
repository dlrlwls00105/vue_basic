<template>
<div>라우트2화면</div>
</template>
<script>
// import axios from 'axios';

export default{
    data(){
        return{
            id:null,
        }
    },
    async created(){
        this.id = this.$route.params.productId;
        console.log(this.id);
        // 아래와 같이 라우터를 통해 전달된 id값을 꺼내어 서버로 데이터 요청한다.
        // const result = await axios.get("http://localhost:8081/product/detail/"+this.id);
        // console.log(result);
    }
}
</script>