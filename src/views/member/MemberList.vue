<template>
    회원목록조회
    <v-container>
        <v-row>
            <v-col>
                <v-card>
                    <v-card-title class="text-center text-h5">
                        회원목록
                    </v-card-title>
                    <v-card-text>
                        <v-table>
                            <thead>
                                <tr>
                                    <th>ID</th><th>이름</th><th>이메일</th><th>상세보기</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="member in memberList" :key="member.id">
                                        <td>{{ member.id }}</td>
                                        <td>{{ member.name }}</td>
                                        <td>{{ member.email }}</td>
                                        <td>
                                            <v-btn :to="`/member/detail/${member.id}`">
                                                상세보기
                                            </v-btn>
                                        </td>
                                </tr>
                            </tbody>
                        </v-table>
                    </v-card-text>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>

<script>
import axios from 'axios'
export default {
  data() {
    return {
      memberList: [],
    }
  },
  async created() {
    try{
    // 1. token 가져오기
    // const token = localStorage.getItem('accessToken')
    // console.log(token)
    // 2. api 요청
    // const result = await axios.get('http://localhost:8081/member/list', {
    //   headers: {
    //     Authorization: `Bearer ${token}`,
    //   },
    // })
        const result = await axios.get('http://localhost:8081/member/list');
        this.memberList = result.data;
        console.log('memberList === ', this.memberList)
    }catch(e){
        console.error(e);
    }
  },
}
</script>
<!-- <script>
import axios from 'axios';

export default{
    data(){
        return{
            memberList: [],
        }
    },
    async created(){
        //token가져오기
        const at = localStorage.getItem("accessToken");
        //api요청
        const result = await axios.get(`${process.env.VUE_APP_API_BASE_URL}/member/list`, {
            headers: {Authorization:`Bearer ${at}`}
        })
        // this.memberList=result.data;

        console.log(result);
        //                     //tab
        // const result = await axios.get("http://localhost:8081/member/list");
        // console.log(result.data.content)
        // this.memberList = result.data.content;

    },

}
</script> -->