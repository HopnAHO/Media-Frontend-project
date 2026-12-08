<template>
    <nav class="m-3 d-flex justify-content-end">
        <router-link to="/" class="text-white btn-danger py-2 px-4 m-3 rounded rounded-2">Home</router-link>
        <router-link to="/register" class="text-white btn-dark py-2 px-4 m-3 rounded rounded-2" v-if="!tokenStatus">Register or Login</router-link>
        <button class="text-white btn-dark py-2 px-4 m-3 rounded rounded-2" @click="logout()" v-if="tokenStatus" >Logout</button>                       
    </nav>  
    <div>
        
        <!--  Recent Articles start -->
        <div class="recent-articles">
            <div class="container">
                <div class="recent-wrapper">
                    <div class="row mb-4 mt-4">
                        <div class="col-2">
                            <h3>What News</h3>
                        </div>
                        <div class="col row">
                            <button class="col btn-dark py-2 px-4 m-3 rounded rounded-2">
                                <div class="text-white" @click="all()">See All</div>
                            </button>   
                            <div class="col row " v-for="(item,index) in CategoryList" :key="index" >
                                <button class="col btn-dark py-2 px-4 m-3 rounded rounded-2">
                                    <div class="text-white" @click="searchById(item.category_id)">{{ item.title }}</div>
                                </button>                                  
                            </div>         
                        </div>                     
                    </div>
                    <div class="d-flex justify-content-end">
                        <input type="text" v-model="searchText" v-on:keyup.enter="searchProcess()" class="form-control col-2">
                        <i class="fa-solid fa-magnifying-glass fs-3 ml-2 mt-2" @click="searchProcess()"></i>
                    </div>
                    <!-- section Tittle -->
                    <div class="row">
                        <div class="col-lg-12">
                            <div class="section-tittle mb-30"></div>
                        </div>
                    </div>
                    <span v-if ="!tokenStatus" class="bg-danger text-white p-3 d-flex justify-content-center rounded mb-3"> You have no permission to see data. Please Login! </span>
                    <span class="text-danger p-3 d-flex justify-content-center rounded mb-3"> {{ NoDataMessage }}</span>
                    <div class="row" v-if="tokenStatus">
                        <div class="col-4" v-for="(item,index) in PostList" 
                                    :key="index">
                            <div class="recent-active dot-style d-flex dot-style" @click="seeDetail(item.post_id)">
                                <div class="single-recent mb-100" >
                                    <div class="what-img">
                                        <img :src="item.image" alt="" />
                                    </div>
                                    <div class="what-cap">
                                        <span class="color1">{{ item.title }}</span>
                                        <h4>
                                            <a href="#">{{ item.description.substr(0,30) }}</a>
                                        </h4>
                                    </div>
                                </div>                               
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <!--Recent Articles End -->
        <!--Start pagination -->
        <div class="pagination-area pb-45 text-center">
            <div class="container">
                <div class="row">
                    <div class="col-xl-12">
                        <div class="single-wrap d-flex justify-content-center">
                            <nav aria-label="Page navigation example">
                                <ul class="pagination justify-content-start">
                                    <li class="page-item">
                                        <a class="page-link" href="#"><span class="flaticon-arrow roted"></span
                      ></a>
                                    </li>
                                    <li class="page-item active">
                                        <a class="page-link" href="#">01</a>
                                    </li>
                                    <li class="page-item">
                                        <a class="page-link" href="#">02</a>
                                    </li>
                                    <li class="page-item">
                                        <a class="page-link" href="#">03</a>
                                    </li>
                                    <li class="page-item">
                                        <a class="page-link" href="#"><span class="flaticon-arrow right-arrow"></span
                      ></a>
                                    </li>
                                </ul>
                            </nav>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <!-- End pagination  -->
    </div>
</template>
<script src="../js/getPost.js"></script>
