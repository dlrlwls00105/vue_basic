import TestVue from "@/components/practice/0.TestVue.vue";
import TestVue2 from "@/components/practice/0.TestVue2.vue";
import { createRouter, createWebHistory } from "vue-router";
// routes에서는 url경로와 화면을 매핑
const routes = [
    {
        path : "/practice/test",
        name: "TestVue",
        component : TestVue
    },
        {
        path : "/practice/test2",
        name: "TestVue2",
        component : TestVue2
    },
]
// 일반적으로 .js에서는 export default가 아닌, named export방식 사용. .vue에서는 export default사용.
export const router = createRouter(
    {
        // vue route방법은 크게 2가지 종류가 있다
        // 1)createWebHistory : http://localhost:3000/member/create 
        // 2)createWebHashHistory : http://localhost:3000/#/member/create 거의안쓰임
        history: createWebHistory(),
        routes
    }
)