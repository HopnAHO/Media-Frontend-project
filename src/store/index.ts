import { createStore } from 'vuex'

export default createStore({
  state: {
    userData : {},
    token : '',
  },
  getters: {
    storageUserData : state => state.userData,
    storageToken: state => state.token  
  },
  mutations: {
  },
  actions: {
    setToken : ({state},value)=> state.token = value,
    setUserData : ({state},value) => state.userData = value
  },
  modules: {
  }
})
