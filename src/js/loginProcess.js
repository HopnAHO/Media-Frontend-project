import axios from "axios";
import {mapGetters} from 'vuex';
export default {
    name : 'loginPage',
    data () {
        return {
            userData: {
                email : '',
                password : '',
            },
            tokenStatus : false,

        }
    },   
    methods: {
        loginProcess () {
            // console.log(this.userData.email);
            axios.post('http://127.0.0.1:8000/api/user/login',this.userData).then((res) => {               
                if(res.data.token == null){
                    this.tokenStatus = true;
                }else{
                   this.storeData(res);
                   this.$router.push({
                        name : 'homePage',
                   }) 
                   //console.log(res.data.token);                              
                }
            });
            this.cleanForm();
        },
        storeData(res){
            this.$store.dispatch('setToken',res.data.token);
            this.$store.dispatch('setUserData',res.data.user)      
        },
        cleanForm () {
            this.userData.email = '',
            this.userData.password = ''
        },
    },
    computed: {        
        // ...mapGetters(['storageToken'])
           
    },
}