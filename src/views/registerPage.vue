<template>
    <div class="container mt-3">
        <div class="col-5 offset-3 shadow-lg justify-content-center mb-3 p-4">
            <div class="mb-3">
                <div class="card-body text-danger shadow-sm mb-3" v-if="requireStaus">Something what's wrong. Please try again!</div>
                <div class="card-body text-danger shadow-sm mb-3" v-if="samePasswordStaus">Password and confirm Password are must be same!</div>
                <div class="card-body text-danger shadow-sm mb-3" v-if="tokenStatus">Already have an account, please try again!</div>
                <div class="card-body text-danger shadow-sm mb-3" v-if="countPssLen">Your password must be at least 8 words!</div>
                <label for="exampleInputEmail1" class="form-label">Name</label>
                <input type="text" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" v-model="userData.name">
            </div>
            <div class="mb-3">
                <label for="exampleInputEmail1" class="form-label">Email address</label>
                <input type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" v-model="userData.email">
            </div>
            <div class="mb-3">
                <label for="exampleInputPassword1" class="form-label">Password</label>
                <input type="password" class="form-control" id="exampleInputPassword1" v-model="userData.password">
            </div>
            <div class="mb-3">
                <label for="exampleInputPassword1" class="form-label">Confirm Password</label>
                <input type="password" class="form-control" id="exampleInputPassword1" v-model="confirmPassword" v-on:keyup.enter="RegisterProcess()">
            </div>
            <button type="button" class="btn-primary px-4 py-2 rounded rounded-2" @click="RegisterProcess()">Register</button>
            <span class="text-primary ml-3" @click="toLogin()">If you have already account, please login!</span>
        </div>       
    </div>
</template>

<script src="../js/registerProcess.js"></script>

