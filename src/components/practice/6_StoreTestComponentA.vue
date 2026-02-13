<template>
<h1>store component A</h1>전역상태관리테스트
<div>지역변수값 : {{ count }}</div>
<v-btn @click="incrementCount()">지역변수 count값 증가</v-btn>
<div>전역변수값 : {{ getStoredCount }}</div>
<v-btn @click="incrementStoreCount()">전역 변수 count값 증가</v-btn>
</template>

<script>
import { practiceStore } from '../store/practice';

export default{
    data(){
        return{
            count:0,
        }
    },
    computed:{//정의: 의존하는 변수 변경되면 함수실행
        getStoredCount(){
            const store=practiceStore();
            return store.getCount;//이 변수
        }
    },
    methods:{
        incrementCount(){
            this.count++;
        },
        incrementStoreCount(){
            const store = practiceStore();//practice.js의 객체를 만들어 가져다씀
            store.incrementCount();
        }
    }
}
</script>