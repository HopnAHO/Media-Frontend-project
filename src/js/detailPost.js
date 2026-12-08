import axios from "axios";
import { mapGetters } from "vuex";
export default {
        name : 'NewsDetail',
        data () {
            return {
                paraData : 0,
                postInfo: {},
                countView: '',
            }
        },
        methods: {
            loadData (postDeatailId) {
                //show data
                let data = {
                    detailId : postDeatailId
                };
                axios.post('http://127.0.0.1:8000/api/post/detail',data).then((res) => {
                    res.data.details.image = 'http://127.0.0.1:8000/postImage/'+res.data.details.image
                    this.postInfo = res.data.details
                    //console.log(this.postInfo);
                }).catch((e)=> {
                    console.log(e);
                });

                //action log process
                let actionData = {
                userId : this.storageUserData.id, 
                postId : postDeatailId,
                };
                axios.post('http://127.0.0.1:8000/api/actionLog/process',actionData).then((res)=> {
                    //return console.log(res.data.result);     
                    this.countView = res.data.result;              
                })    
            },
        },
        computed: {
             ...mapGetters(['storageUserData']),

        },
        mounted () {
            this.paraData = this.$route.params.newsId;
            this.loadData(this.paraData);                      
        }
    }