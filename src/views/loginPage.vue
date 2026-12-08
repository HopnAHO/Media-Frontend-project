<template>
    <nav class="m-3 d-flex justify-content-end">
        <router-link to="/" class="text-white btn-danger py-2 px-4 m-3 rounded rounded-2">Home</router-link>
        <router-link to="/register" class="text-white btn-dark py-2 px-4 m-3 rounded rounded-2" >Register</router-link>
        <!-- <button class="text-white btn-dark py-2 px-4 m-3 rounded rounded-2" @click="logout()" >Logout</button>                        -->
    </nav>
    <div class="container">
        <div class="col-5 offset-3 shadow-lg justify-content-center mb-3 p-4">
            <div class="mb-3">
                <div class="card-body text-danger shadow-sm mb-3" v-if="tokenStatus">Password or email what's wrong. Must be fill correctly!</div>
                <label for="exampleInputEmail1" class="form-label">Email address</label>
                <input type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" v-model="userData.email">
            </div>
            <div class="mb-3">
                <label for="exampleInputPassword1" class="form-label">Password</label>
                <input type="password" class="form-control" id="exampleInputPassword1" v-model="userData.password" v-on:keyup.enter="loginProcess()">
            </div>
            <button type="button" class="btn-primary px-4 py-2 rounded rounded-2" @click="loginProcess()">Login</button>
        </div>       
    </div>
</template>

<script src="../js/loginProcess.js"></script>
