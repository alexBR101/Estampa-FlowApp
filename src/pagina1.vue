<script setup>

import {ref} from 'vue'

let ecuacion = ref(0);

function cambio(numero){

  if(numero == 0){
    ecuacion.value = 0;
  }  else if(numero == 1){
    ecuacion.value = 1;
  }  else if(numero == 2){
    ecuacion.value = 2;
  }  else if(numero == 3){
    ecuacion.value = 3;
  }


}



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


  <h1 class="ttitle1">CAMISAS OVERZISE</h1>


<!--  Aqui colocaremos las playeras y botones overzise-->


  <section>

    <div class="botones">

      <button @click="cambio(0)" class="but1"><img class="im1" src="../public/camisasoverzise/negro/LMX_Pro_300dpi_1783467586926.png"></button>
      <button @click="cambio(1)" class="but2"><img class="im2" src="../public/camisasblancas/LMX_Pro_300dpi_1783468532920.png"></button>
      <button @click="cambio(2)" class="but3"><img class="im3" src="../public/camisasoverzise/acidGris/LMX_Pro_300dpi_1783467627367.png"></button>
      <button @click="cambio(3)" class="but4"><img class="im4" src="../public/camisasoverzise/acidNegro/LMX_Pro_300dpi_1783467635793.png"></button>

    </div>

    <h3 class="ttitle1">Tallas disponibles</h3>
    <div class="title2"><h4>M</h4><h4>L</h4></div>

    <div class="contenedor7" v-if="ecuacion === 0">

      <img class="i1" src="../public/camisasoverzise/negro/Diseño%20sin%20título%20(44).png">
      <img class="i1" src="../public/camisasoverzise/negro/Diseño%20sin%20título%20(45).png">
      <img class="i1" src="../public/camisasoverzise/negro/Diseño%20sin%20título%20(46).png">
      <img class="i1" src="../public/camisasoverzise/negro/Diseño%20sin%20título%20(47).png">
      <img class="i1" src="../public/camisasoverzise/negro/Diseño%20sin%20título%20(48).png">
      <img class="i1" src="../public/camisasoverzise/negro/Diseño%20sin%20título%20(49).png">
      <img class="i1" src="../public/camisasoverzise/negro/Diseño%20sin%20título%20(50).png">
      <img class="i1" src="../public/camisasoverzise/negro/Diseño%20sin%20título%20(51).png">
      <img class="i1" src="../public/camisasoverzise/negro/Diseño%20sin%20título%20(52).png">
      <img class="i1" src="../public/camisasoverzise/negro/Diseño%20sin%20título%20(53).png">
      <img class="i1" src="../public/camisasoverzise/negro/Diseño%20sin%20título%20(54).png">
      <img class="i1" src="../public/camisasoverzise/negro/Diseño%20sin%20título%20(55).png">
      <img class="i1" src="../public/camisasoverzise/negro/Diseño%20sin%20título%20(56).png">
      <img class="i1" src="../public/camisasoverzise/negro/Diseño%20sin%20título%20(57).png">

      <div class="infantil">



      </div>


    </div>
    <div class="contenedor7" v-else-if="ecuacion === 1">

      <img class="i1" src="../public/camisasoverzise/blanco/Diseño%20sin%20título%20(2).png">
      <img class="i1" src="../public/camisasoverzise/blanco/Diseño%20sin%20título%20(3).png">
      <img class="i1" src="../public/camisasoverzise/blanco/Diseño%20sin%20título%20(4).png">
      <img class="i1" src="../public/camisasoverzise/blanco/Diseño%20sin%20título%20(5).png">
      <img class="i1" src="../public/camisasoverzise/blanco/Diseño%20sin%20título%20(6).png">
      <img class="i1" src="../public/camisasoverzise/blanco/Diseño%20sin%20título%20(7).png">
      <img class="i1" src="../public/camisasoverzise/blanco/Diseño%20sin%20título%20(8).png">
      <img class="i1" src="../public/camisasoverzise/blanco/Diseño%20sin%20título%20(9).png">
      <img class="i1" src="../public/camisasoverzise/blanco/Diseño%20sin%20título%20(10).png">
      <img class="i1" src="../public/camisasoverzise/blanco/Diseño%20sin%20título%20(11).png">
      <img class="i1" src="../public/camisasoverzise/blanco/Diseño%20sin%20título%20(12).png">
      <img class="i1" src="../public/camisasoverzise/blanco/Diseño%20sin%20título%20(13).png">
      <img class="i1" src="../public/camisasoverzise/blanco/Diseño%20sin%20título%20(14).png">
      <img class="i1" src="../public/camisasoverzise/blanco/Diseño%20sin%20título%20(15).png">
      <img class="i1" src="../public/camisasoverzise/blanco/Diseño%20sin%20título%20(16).png">
      <img class="i1" src="../public/camisasoverzise/blanco/Diseño%20sin%20título%20(17).png">
      <img class="i1" src="../public/camisasoverzise/blanco/Diseño%20sin%20título%20(18).png">

      <div class="infantil">



      </div>

    </div>
    <div class="contenedor7" v-else-if="ecuacion === 2">

      <img class="i1" src="../public/camisasoverzise/acidGris/Diseño%20sin%20título%20(34).png">
      <img class="i1" src="../public/camisasoverzise/acidGris/Diseño%20sin%20título%20(35).png">
      <img class="i1" src="../public/camisasoverzise/acidGris/Diseño%20sin%20título%20(36).png">
      <img class="i1" src="../public/camisasoverzise/acidGris/Diseño%20sin%20título%20(37).png">
      <img class="i1" src="../public/camisasoverzise/acidGris/Diseño%20sin%20título%20(38).png">
      <img class="i1" src="../public/camisasoverzise/acidGris/Diseño%20sin%20título%20(39).png">
      <img class="i1" src="../public/camisasoverzise/acidGris/Diseño%20sin%20título%20(40).png">
      <img class="i1" src="../public/camisasoverzise/acidGris/Diseño%20sin%20título%20(41).png">
      <img class="i1" src="../public/camisasoverzise/acidGris/Diseño%20sin%20título%20(42).png">
      <img class="i1" src="../public/camisasoverzise/acidGris/Diseño%20sin%20título%20(43).png">

      <div class="infantil">



      </div>

    </div>
    <div class="contenedor7" v-else-if="ecuacion === 3">

      <img class="i1" src="../public/camisasoverzise/acidNegro/Diseño%20sin%20título%20(19).png">
      <img class="i1" src="../public/camisasoverzise/acidNegro/Diseño%20sin%20título%20(20).png">
      <img class="i1" src="../public/camisasoverzise/acidNegro/Diseño%20sin%20título%20(21).png">
      <img class="i1" src="../public/camisasoverzise/acidNegro/Diseño%20sin%20título%20(22).png">
      <img class="i1" src="../public/camisasoverzise/acidNegro/Diseño%20sin%20título%20(23).png">
      <img class="i1" src="../public/camisasoverzise/acidNegro/Diseño%20sin%20título%20(24).png">
      <img class="i1" src="../public/camisasoverzise/acidNegro/Diseño%20sin%20título%20(25).png">
      <img class="i1" src="../public/camisasoverzise/acidNegro/Diseño%20sin%20título%20(26).png">
      <img class="i1" src="../public/camisasoverzise/acidNegro/Diseño%20sin%20título%20(27).png">
      <img class="i1" src="../public/camisasoverzise/acidNegro/Diseño%20sin%20título%20(28).png">
      <img class="i1" src="../public/camisasoverzise/acidNegro/Diseño%20sin%20título%20(29).png">
      <img class="i1" src="../public/camisasoverzise/acidNegro/Diseño%20sin%20título%20(30).png">
      <img class="i1" src="../public/camisasoverzise/acidNegro/Diseño%20sin%20título%20(31).png">
      <img class="i1" src="../public/camisasoverzise/acidNegro/Diseño%20sin%20título%20(32).png">
      <img class="i1" src="../public/camisasoverzise/acidNegro/Diseño%20sin%20título%20(33).png">

      <div class="infantil">



      </div>

    </div>

    <div class="contenedor8">

      <h2 class="titulo3">Convenios</h2>
      <p class="parrafo3">En Estampa & Flow, nuestra pasión por el diseño y la calidad no se detiene. Nos llena de orgullo anunciar que hemos consolidado convenios estratégicos con los gimnasios y barberías más destacados de la región. Gracias a esta alianza, es muy probable que encuentres nuestro arte y estilo personalizado presente en tus lugares favoritos mientras entrenas o recibes tu corte habitual. Estamos donde tú estás, acompañando tu ritmo de vida con identidad única y creatividad. Mantente muy atento a nuestro trabajo, porque cada vez estamos más cerca de ti, llevando la esencia de Estampa & Flow a cada rincón de Uruapan.</p>
    </div>

    <h2 class="finall">Nuestros materiales</h2>
    <p class="final2">En Estampa & Flow, priorizamos el equilibrio perfecto entre comodidad y resistencia. Por ello, nuestras prendas están confeccionadas con una mezcla premium de 50% algodón y 50% poliéster. Esta composición técnica ha sido seleccionada cuidadosamente para brindarte lo mejor de dos mundos: la suavidad, frescura y transpirabilidad natural del algodón, junto con la durabilidad, resistencia a las arrugas y facilidad de cuidado que ofrece el poliéster. El resultado es una pieza de vestir que mantiene su forma, viveza en los colores y calidad de estampado tras cada lavada. Es el textil ideal para acompañar tu estilo activo, garantizando confort total sin perder nunca esa esencia única.</p>



    <h3 class="final">Tienes algo en mente?</h3>

  </section>


  <!--  Aqui colocaremos las playeras y botones overzise-->
</template>

<style scoped>

/*titulo*/
.ttitle1{text-align: center}

/*titulo*/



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



/*camisas agregadas al catalogo con botones*/
.botones{
  margin: 10vh 5vw;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
}
.im1, .im2, .im3, .im4{width: 50%;}
.im1{grid-column: 1/2;}
.im2{grid-column: 2/3;}
.im3{grid-column: 3/4;}
.im4{grid-column: 4/5;}
.but1, .but2, .but3, .but4{border: none;background-color: rgba(0,0,0,.3);}




.img5{width: 90%; border-radius: 3rem; margin: 0 5%}

.titulo2{text-align: center}
.contenedor6{border: 1px solid #000000; margin: 5vh 5vw}
.parrafo1{text-align: justify; margin: 4vh 4vw}


.contenedor7{
  display: grid;
  width: 100%;
  grid-template-columns: 1fr 1fr;
}
.i1{width: 100%}

.title2{display: flex; justify-content: space-evenly;}
h4{border: 1px solid #000000; padding: 2vh 5vw;}

.titulo3{text-align: center; margin: 8vh 0 5vh 0}
.parrafo3{text-align: justify; border: 1px solid #000000; margin: 5vh 5vw; padding: 3vh 3vw}

.final{text-align: center}

.finall{text-align: center;}
.final2{text-align: justify; border-radius: 2rem; padding: 5vh 3vw; margin: 5vh 5vw; background-color: #000000; color: #fff}


/*camisas agregadas al catalogo con botones*/

</style>