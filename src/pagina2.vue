<script setup>

</script>

<template>
  <!--aqui usamos los logos de face insta y whatsapp-->
  <div class="contenedor1">

    <img class="img1" src="../public/logo/logocompleto.png">

    <div class="contenedor2">

      <a href="https://www.facebook.com/share/14kGjnrqmDJ/"><img class="img2" src="../public/insta_face_whatsapp/lf.jpg"></a>
      <a href="https://www.instagram.com/estampa_y_flow?igsh=eHZycDJhczloZmFz"><img class="img3" src="../public/insta_face_whatsapp/li.jpg"></a>
      <a href="https://wa.me/524524433677?text=Hola%2C%20me%20interesa%20una%20cotizaci%C3%B3n%20o%20informaci%C3%B3n%20sobre%20Estampa%20%26%20Flow"><img class="img4" src="../public/insta_face_whatsapp/lw.jpg"></a>

    </div>

  </div>
  <!--aqui usamos los logos de face insta y whatsapp-->

  <!--  titulo de todo-->
  <h1 class="ttitle1">CUADROS
  SUBLIMADOS</h1>
  <!--  titulo de todo-->

<!--  aqui colocare las imagenes de los cuadros-->

  <section class="seccion1">
    
    <div class="conten1">
      
      <img class="l1" src="../public/cuadros/a1.jpg">
      <img class="l1" src="../public/cuadros/a2.jpg">
      <img class="l1" src="../public/cuadros/a3.jpg">
      <img class="l1" src="../public/cuadros/a5.jpg">
      <img class="l1" src="../public/cuadros/a6.jpg">
      <img class="l1" src="../public/cuadros/a8.jpg">
      <img class="l1" src="../public/cuadros/aa1.jpg">
      <img class="l1" src="../public/cuadros/b2.jpg">
      <img class="l1" src="../public/cuadros/c1.jpg">
      <img class="l1" src="../public/cuadros/c2.jpg">
      <img class="l1" src="../public/cuadros/c3.jpg">
      <img class="l1" src="../public/cuadros/c4.png">
      <img class="l1" src="../public/cuadros/c6.png">
      <img class="l1" src="../public/cuadros/c7.jpg">
      <img class="l1" src="../public/cuadros/c8.jpg">
      <img class="l1" src="../public/cuadros/c9.jpg">
      
    </div>
    
  </section>

  <!--  aqui colocare las imagenes de los cuadros-->
</template>

<style scoped>
/*aqui utilizamos los logos de insta face y whatsapp*/
.img1{

  width: 100%;

}
.img2, .img3, .img4{width: 90%; padding: 5vh 0;}

.contenedor1{
  display: grid;
  grid-template-columns: 1fr 1fr;
}
.img1{
  grid-column: 1/2;
}
.contenedor2{
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
}

/*aqui utilizamos los logos de insta face y whatsapp*/

/*titulo 1*/
.ttitle1{text-align: center;}

/*titulo 1*/

/*aqui colocaremos las imagenes de los cuadros*/

.conten1{

  display: grid;
  grid-template-columns: 1fr 1fr;
  max-width: 100%;

}
.l1{width: 70%; padding: 3vh 3vw; margin: 0 0 0 4vw}


/*aqui colocaremos las imagenes de los cuadros*/
</style>