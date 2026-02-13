import { defineStore } from "pinia";

export const cartStore = defineStore('cart', {
// 상태초기화
    state: () => ({
        // 전역상태관리의 변수값은 화면새로고침시 전체가 리셋->로컬스토리지(모든값이 문자열로저장)에 저장
        totalQuantity: parseInt(localStorage.getItem("totalQuantity")) || 0,
        productInCart: JSON.parse(localStorage.getItem("productsInCart")) || []
    }),
    // 상태값을 변경하는 메서드
    actions:{
        addCart(product){
            this.totalQuantity += product.productCount;
            localStorage.setItem("totalQuantity", this.totalQuantity);
            const existProduct = this.getProductsInCart.find(p=>p.productId === product.productId);
            if(existProduct){
                existProduct.productCount += product.productCount;
            }else{
                this.productInCart.push(product);
            }
            localStorage.setItem("productsInCart", JSON.stringify(this.productInCart));
        },
        clearCart(){
            localStorage.removeItem("productsInCart");
            localStorage.removeItem("totalQuantity");
            this.productInCart = [];
            this.totalQuantity = 0;
        }
    },
    // 상태값을 가져가기위한 메서드
    getters:{
        getTotalQuantity: state => state.totalQuantity,
        getProductsInCart: state => state.productInCart,
    }
}
)