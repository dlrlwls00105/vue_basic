import { defineStore } from "pinia";

export const cartStore = defineStore('cart', {
// 상태초기화
    state: () => ({
        totalQuantity: 0
    }),
    // 상태값을 변경하는 메서드
    actions:{
        addCart(product){
            this.totalQuantity += product.productCount;
        }
    },
    // 상태값을 가져가기위한 메서드
    getters:{
        getTotalQuantity: state => state.totalQuantity
    }
}
)