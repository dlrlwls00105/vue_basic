<template>
  <div class="container">
    <section class="auth-section">
      <h1>서비스 상태</h1>
      <div class="auth-controls">
        <button v-if="!isLogined" @click="doLogin()" class="btn btn-login">로그인</button>
        <button v-if="isLogined" @click="doLogout()" class="btn btn-logout">로그아웃</button>
        <p class="status-text">현재 상태: <strong>{{ isLogined ? '로그인 됨' : '로그아웃 됨' }}</strong></p>
      </div>
    </section>

    <hr />

    <section class="product-section">
      <h1>📦 상품 목록 조회</h1>
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>상품명</th>
              <th>상품가격</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="product in productList" :key="product.id">
              <td>{{ product.id }}</td>
              <td class="product-name">{{ product.name }}</td>
              <td class="product-price">{{ formatPrice(product.price) }}</td>
            </tr>
            <tr v-if="productList.length === 0">
              <td colspan="3" class="no-data">상품 정보를 불러오는 중이거나 데이터가 없습니다.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      isLogined: false,
      productList: []
    }
  },
  async created() {
    try {
      const result = await axios.get("http://localhost:8081/product/list");
      this.productList = result.data.content;
    } catch (error) {
      console.error("데이터를 불러오는데 실패했습니다:", error);
    }
  },
  methods: {
    doLogin() { this.isLogined = true; },
    doLogout() { this.isLogined = false; },
    formatPrice(price) {
      return new Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW' }).format(price);
    }
  }
}
</script>

<style scoped>
/* 전체 컨테이너 */
.container {
  max-width: 800px;
  margin: 40px auto;
  padding: 20px;
  font-family: 'Pretendard', -apple-system, sans-serif;
  color: #333;
}

h1 {
  font-size: 1.5rem;
  margin-bottom: 20px;
  color: #2c3e50;
}

/* 버튼 스타일 */
.auth-controls {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 30px;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.3s ease;
}

.btn-login {
  background-color: #42b883;
  color: white;
}

.btn-login:hover {
  background-color: #33a06f;
}

.btn-logout {
  background-color: #ff5252;
  color: white;
}

.btn-logout:hover {
  background-color: #e04848;
}

/* 테이블 스타일 */
.table-wrapper {
  overflow-x: auto;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

table {
  width: 100%;
  border-collapse: collapse;
  background-color: white;
}

th, td {
  padding: 15px;
  text-align: center;
  border-bottom: 1px solid #eee;
}

th {
  background-color: #f8f9fa;
  font-weight: 600;
  color: #666;
}

tr:hover {
  background-color: #fcfcfc;
}

.product-name {
  font-weight: 500;
  color: #2c3e50;
}

.product-price {
  color: #42b883;
  font-weight: bold;
}

.no-data {
  padding: 40px;
  color: #999;
}

hr {
  margin: 40px 0;
  border: 0;
  border-top: 1px solid #eee;
}
</style>