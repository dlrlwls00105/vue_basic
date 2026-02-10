<template>
    
    <v-container>
        <div>Vuetify 컴포넌트 연습</div>
        <v-row>
            <!--  한 row의 전체 col 수는 12이다.  -->
            <v-col cols="4" class="ma-4" style="background-color: lightgray;">
                컬럼1
            </v-col>
            <v-col cols="4" class="ma-4" style="background-color: lightblue;">
                컬럼2
            </v-col>
        </v-row>
        <v-row>
            <v-card class="ma-4">
                <v-card-title>
                    회원가입
                </v-card-title>
                <v-card-text>
                    회원가입을 해주세요.
                </v-card-text>
            </v-card>
        </v-row>
        <v-row>
            <v-simple-table>
                <thead>
                    <tr>
                        <th>이름</th>
                        <th>이메일</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>홍길동</td>
                        <td>hong@naver.com</td>
                    </tr>
                    <tr>
                        <td>김철수</td>
                        <td>kim@naver.com</td>
                    </tr>
                </tbody>
            </v-simple-table>
        </v-row>
        <v-row>
            <v-card>
                <!-- vuetify와 순수css를 함께적용가능 그러나 원하는 디자인적용위해서는 -->
                <v-card-title class="abc" id="signup-title">
                    회원가입
                </v-card-title>
                <v-card-text>
                    <v-form>
                        <v-text-field label="name" name="name" type="text" placeholder="이름을 입력하시오."/>
                        <v-text-field label="email" name="email" type="email"/>
                        <v-text-field label="password" name="password" type="password"/>
                        <v-btn color="primary">회원가입</v-btn>
                    </v-form>
                </v-card-text>
            </v-card>
        </v-row>
        
    </v-container>
    <v-btn @click="showPopup">기본 팝업</v-btn>
    <v-btn @click="showCustomDialogPopup">모달창(커스텀)</v-btn>
    <!-- v-dialog는 내부적으로 true/false값을 가지고 외부에 공개될지 말지 여부결정 -->
    <v-dialog v-model="trueOfFalse" max-width="400px">
        <v-card>
            <v-card-title>정말 취소하시겠습니까?</v-card-title>
            <v-card-actions>
                <v-btn color="primary" @click="confirm()">예</v-btn>
                <v-btn color="secondary" @click="reset()">아니오</v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>
</template>

<script>
    export default {
        data() {
            return {
                trueOfFalse: false,
            }
        },
        methods: {
            showPopup() {
                alert("hello world");
            },
            showCustomDialogPopup() {
                this.trueOfFalse = true;
            },
            confirm(){
                //상황에 맞는 적절한 로직
                this.trueOfFalse = false;
            },
            reset(){
                this.trueOfFalse = false;
            }
        }
    }
</script>

<style>
#signup-title{
    background-color: lightgray;
}
.abc{
    color: blue;
}
</style>