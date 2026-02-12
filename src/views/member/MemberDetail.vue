<template>
    <v-container>
        <v-row>
            <v-col>
                <v-card>
                    <v-card-title class="text-center text-h5">
                        회원상세조회
                    </v-card-title>
                    <v-card-text>
                        <v-table>
                            <tbody>
                                <tr>
                                    <td>ID:</td><td>{{ member.id }}</td>
                                </tr>
                                <tr>
                                    <td>NAME:</td><td>{{ member.name }}</td>
                                </tr>
                                <tr>
                                    <td>EMAIL:</td><td>{{ member.email }}</td>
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
    props:['isMyPage'],
  data() {
    return {
      member: {},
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
    if(this.isMyPage){
        const result = await axios.get(`${process.env.VUE_APP_API_BASE_URL}/member/myinfo`);
        this.member = result.data;
    }else{
        const id =this.$route.params.memberId;
        const result = await axios.get(`${process.env.VUE_APP_API_BASE_URL}/member/detail/${id}`);
        this.member = result.data;
    }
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