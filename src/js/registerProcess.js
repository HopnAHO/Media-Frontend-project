import axios from "axios";
export default {
        name : 'registerPage',
        data () {
            return {
                userData: {
                    name : '',
                    email : '',
                    password : '',
                    
                },
                confirmPassword : '',
                samePasswordStaus : false,
                requireStaus : false,
                tokenStatus : false,
                countPssLen : false,
            }
        },
        methods: {
            toLogin () {
                this.$router.push({
                    name : 'login',
                })
            },
            RegisterProcess(){
                if(this.userData.name != '' && this.userData.email != '' && this.userData.password != '' && this.confirmPassword != ''){
                    this.requireStaus = false;
                    if(this.userData.password.length >= 8){
                        if(this.userData.password == this.confirmPassword){
                        this.samePasswordStaus = false;                       
                        //alert('ok');
                        axios.post('http://127.0.0.1:8000/api/user/register',this.userData).then((res) => {
                            // console.log(res.data.token);
                            if(res.data.token != null){
                                this.setStorageToken(res);
                                this.$router.push({
                                    name : 'homePage',
                                })
                            }else{
                                this.tokenStatus = true;
                            }
                            }).catch((e) => console.log(e));
                            this.clearAll();
                        }else{
                            this.samePasswordStaus = true;
                            }
                    }else{
                        this.countPssLen = true;
                    }                  
                }else{
                    this.requireStaus = true;
                }
            },
            setStorageToken(res){
                this.$store.dispatch('setToken',res.data.token);
                this.$store.dispatch('setUserData',res.data.user)
            },
            clearAll(){
                this.userData.name = '',
                this.userData.email = '',
                this.userData.password = '',
                this.confirmPassword = ''    
            }
        }
    }