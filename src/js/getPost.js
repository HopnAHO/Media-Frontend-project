import axios from 'axios';
import { mapGetters } from "vuex";
export default{
        name:'homePage',
        data () {
            return {
                message : 'aung aung',
                PostList : {},
                CategoryList : {},
                searchText :'',
                tokenStatus : false,
                NoDataMessage : '' ,
            }
        },
        methods: {
            getPostData () {
                axios.get('http://127.0.0.1:8000/api/allPost')
                        .then((response) => {
                            for(let i=0 ; i < response.data.post.length; i++ ){
                                response.data.post[i].image = "http://127.0.0.1:8000/postImage/"+response.data.post[i].image;
                            }
                            //console.log(response.data.post);
                            this.PostList = response.data.post;
                        });
            },
            loadCategory(){
                axios.get('http://127.0.0.1:8000/api/allCategory')
                    .then((res)=> {
                        this.CategoryList = res.data.category;
                    })
                    .catch((e)=> {
                        console.log(e);
                    })
            },
            searchProcess(){               
                // console.log(this.searchText);
                let search = {
                    key : this.searchText,
                }

                axios.post('http://127.0.0.1:8000/api/post/search',search).then((res) => {
                    if(res.data.result.length > 0){
                        for(let i=0; i < res.data.result.length; i++){
                        res.data.result[i].image = 'http://127.0.0.1:8000/postImage/'+ res.data.result[i].image;
                        }
                        this.PostList = res.data.result;
                        this.NoDataMessage = '';
                    }else{
                        this.NoDataMessage = "There is no data from your searching!";
                        this.PostList = {};
                    }                                                
                    }).catch((e) => {
                        console.log(e);
                        
                    })
            },
            searchById(id){
                let data = {
                    categoryId : id,
                }
                axios.post('http://127.0.0.1:8000/api/category/search',data).then((res) => {
                    if(res.data.result.length > 0){
                        for(let i=0; i < res.data.result.length; i++){
                        res.data.result[i].image = 'http://127.0.0.1:8000/postImage/'+ res.data.result[i].image;
                        }
                        this.PostList = res.data.result;
                        this.NoDataMessage = '';

                    }else{
                        this.NoDataMessage = "There is no data from that category!";
                        this.PostList = {};
                    }                            
                    }).catch((e) => {
                        console.log(e);
                        
                    })
            },  
            all(){
                this.getPostData();
                this.NoDataMessage = '';
            },
            seeDetail(id){
                this.$router.push({
                    name : 'newsDetail',
                    params : {
                        newsId : id,
                    },
                });
                // console.log(id);
            },
            checkToken(){
                if(this.storageToken != null && this.storageToken != undefined && this.storageToken != ''){
                    this.tokenStatus = true;
                }else{
                    this.tokenStatus = false;
                }
            },
            logout () {
                this.$store.dispatch('setToken','');
                this.$store.dispatch('setUserData','')
                this.$router.push({
                    name: 'register',
                });               
            },
               // alert(id);
            
        },
        mounted () {
            this.checkToken();
            this.getPostData();
            this.loadCategory();
        },
        computed: {        
        ...mapGetters(['storageToken'])                                     
           
        },
    };