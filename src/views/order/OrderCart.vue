<template>
<v-container>
    <v-row justify="center">
        <v-col class="text-center text-h5">
            장바구니 목록
        </v-col>
    </v-row>
    <v-row justify="space-between">
        <v-col cols="auto">
            <v-btn color="secondary">장바구니 비우기</v-btn>
        </v-col >
        <v-col cols="auto">
            <v-btn color="primary">주문하기</v-btn>
        </v-col>
    </v-row>
    <v-row>
        <v-col>
            <v-table>
                <thead>
                    <tr>
                        <th>제품ID</th>
                        <th>제품명</th>
                        <th>가격</th>
                        <th>주문수량</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="product in getProductsInCart" :key="product.productId">
                        <td>{{ product.productId }}</td>
                        <td>{{ product.productName }}</td>
                        <td>{{ product.price }}</td>
                        <td>{{ product.productCount }}</td>
                    </tr>
                </tbody>
            </v-table>
        </v-col>
    </v-row>
</v-container>
</template>
<script>
import { cartStore } from '@/components/store/cart';

export default{
    data(){
        return{

        }
    },
    computed:{
        getProductsInCart(){
            const store = cartStore();
            return store.getProductsInCart;
        }
    },
}
</script>