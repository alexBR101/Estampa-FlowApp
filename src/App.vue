<script setup>



</script>





<template>

  <div class="cont">

    <router-link class="camara1" to="/">Normal</router-link>
    <router-link class="camara2" to="/overzise">Overzise</router-link>
    <router-link class="camara3" to="/cuadros">Cuadros</router-link>

  </div>


  <router-view></router-view>
</template>









<style scoped>

.cont{

  background-color: rgba(0,0,0, 0.9);
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  text-align: center;

}
.camara1, .camara2, .camara3{

  color: #ffffff;
  text-decoration: none;

}
.camara1{grid-column: 1/2; padding: 3vh 0;}
.camara2{grid-column: 2/3; padding: 3vh 0;}
.camara3{grid-column: 3/4; padding: 3vh 0;}
.camara1:active{background-color: #ffffff; color: #000000;}
.camara2:active{background-color: #ffffff; color: #000000;}
.camara3:active{background-color: #ffffff; color: #000000;}



</style>
