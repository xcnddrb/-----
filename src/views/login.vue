<template>
  <div v-if="miyao===0" class="flex" style="background-color:rgb(222,222,222); width: 100vw; height: 100vh; justify-content: center;align-items: center;">
  <div class="flex" style="align-items: center; background-color: rgb(255, 255, 255); border-radius: 10px; width: 600px;height: 400px;">
  <div style="width: 100px; height: 50px;display: flex; justify-content: space-between; align-items: center;margin-bottom: 10px;">
    <h1 style="font-size: 40px;">登</h1>
    <h1 style="font-size: 40px;">录</h1>
  </div>
  <form @submit.prevent="login" class="flex" style="font-size: 20px; align-items: center;">
      <span style="margin:5px 0">
      账号：<input class="input" placeholder="请输入用户名" v-model="inusername" type="text">
      </span>
      <span style="margin:10px 0">
        密码：<input class="input" placeholder="请输入密码" v-model="inpassword" type="password">
      </span>
      <button type="submit" style="padding: 1px; width: 80px; height: 30px; font-size: 20px; margin-top: 20px;">登录</button>
  </form>
  </div>
  </div>
  <div v-if="miyao===1">
    <button @click="miyao=0">
      退出登录
    </button>
  </div>
</template>
<script>
export default{
  data(){
    return {
      miyao: 0,
      inusername:'',
      inpassword:'',
      username:"admin",
      password:"123456"
    }
  },
  methods:{
    login(){
      if(this.inusername===this.username&&this.password===this.password){
        this.$router.push('/child')
      }else{
        alert("账号或密码不正确")
      }
    }
  }
}
</script>
<style>
.flex{
display: flex;
flex-direction: column;
}
.input{
width:200px;
height: 23px;
}
</style>