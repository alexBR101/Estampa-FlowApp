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

  <!--  titulo de todo-->
  <h1 class="ttitle1">CAMISAS
    NORMALES</h1>
  <!--  titulo de todo-->

  <!--  camisas agregadas al catalogo y con botones-->

  <section class="contenedor4">

    <div class="contenedor5">
      
      <img class="img5" src="../public/camisasybotones/dissen.png">


      <div class="contenedor6">
        <h2 class="titulo2">¿Por Que?</h2>
        <h2 class="titulo2">Estampa & Flow</h2>
        <p class="parrafo1">Nuestra marca es mucho más que estampa y estilo; es una declaración de identidad que redefine la autenticidad en cada diseño. Combinamos una técnica impecable con un flujo creativo inigualable</p>

      </div>

    </div>

    <div class="contenedor88">

      <h2 class="titulo8">Quienes somos?</h2>
      <p class="parrafo8">Somos un pequeño negocio apasionado ubicado en la zona rural de Uruapan, Michoacán. Nuestra misión es simple: transformar tus ideas en realidad. Nos dedicamos a plasmar tu creatividad en prendas personalizadas de alta calidad y a consentirte con los mejores waffles, crepas y frappes de la región. Creemos que cada proyecto tiene una historia y estamos aquí para darle vida con estilo propio. Ya sea un diseño único para vestir o un antojo especial, trabajamos con dedicación para que cada detalle refleje tu esencia. En Estampa & Flow, tu imaginación es el límite y nosotros somos tu mejor aliado creativo.</p>
    </div>

    <div class="botones">

      <button @click="cambio(0)" class="but1"><img class="im1" src="../public/botones/negra.png"></button>
      <button @click="cambio(1)" class="but2"><img class="im2" src="../public/camisasblancas/LMX_Pro_300dpi_1783468532920.png"></button>
      <button @click="cambio(2)" class="but3"><img class="im3" src="../public/botones/vino.png"></button>
      <button @click="cambio(3)" class="but4"><img class="im4" src="../public/botones/mezclilla.png"></button>

    </div>

    <h3 class="ttitle1">Tallas disponibles</h3>
    <div class="title2"><h4>M</h4><h4>L</h4></div>

    <div class="contenedor7" v-if="ecuacion === 0">

      <img class="i1" src="../public/camisasnegras/a.png">
      <img class="i1" src="../public/camisasnegras/b.png">
      <img class="i1" src="../public/camisasnegras/c.png">
      <img class="i1" src="../public/camisasnegras/d.png">
      <img class="i1" src="../public/camisasnegras/e.png">
      <img class="i1" src="../public/camisasnegras/f.png">
      <img class="i1" src="../public/camisasnegras/1.png">
      <img class="i1" src="../public/camisasnegras/2.png">
      <img class="i1" src="../public/camisasnegras/3.png">
      <img class="i1" src="../public/camisasnegras/4.png">
      <img class="i1" src="../public/camisasnegras/5.png">
      <img class="i1" src="../public/camisasnegras/x1.png">
      <img class="i1" src="../public/camisasnegras/x2.png">
      <img class="i1" src="../public/camisasnegras/x3.png">
      <img class="i1" src="../public/camisasnegras/x5.png">
      <img class="i1" src="../public/camisasnegras/z1.png">


      <div class="infantil">



      </div>


    </div>
    <div class="contenedor7" v-else-if="ecuacion === 1">
      
      <img class="i1" src="../public/camisasblancas/Diseño%20sin%20título%20(58).png">
      <img class="i1" src="../public/camisasblancas/Diseño%20sin%20título%20(64).png">
      <img class="i1" src="../public/camisasblancas/Diseño%20sin%20título%20(65).png">
      <img class="i1" src="../public/camisasblancas/Diseño%20sin%20título%20(66).png">
      <img class="i1" src="../public/camisasblancas/Diseño%20sin%20título%20(67).png">
      <img class="i1" src="../public/camisasblancas/Diseño%20sin%20título%20(68).png">
      <img class="i1" src="../public/camisasblancas/Diseño%20sin%20título%20(69).png">
      <img class="i1" src="../public/camisasblancas/Diseño%20sin%20título%20(70).png">
      <img class="i1" src="../public/camisasblancas/Diseño%20sin%20título%20(71).png">
      <img class="i1" src="../public/camisasblancas/Diseño%20sin%20título%20(72).png">
      <img class="i1" src="../public/camisasblancas/Diseño%20sin%20título%20(73).png">
      <img class="i1" src="../public/camisasblancas/Diseño%20sin%20título%20(74).png">
      <img class="i1" src="../public/camisasblancas/Diseño%20sin%20título%20(75).png">
      <img class="i1" src="../public/camisasblancas/Diseño%20sin%20título%20(76).png">

      <div class="infantil">



      </div>

    </div>
    <div class="contenedor7" v-else-if="ecuacion === 2">

      <img class="i1" src="../public/camisasvino/vino.png">
      <img class="i1" src="../public/camisasvino/vino.png">
      <img class="i1" src="../public/camisasvino/vino.png">
      <img class="i1" src="../public/camisasvino/vino.png">
      <img class="i1" src="../public/camisasvino/vino.png">
      <img class="i1" src="../public/camisasvino/vino.png">
      <img class="i1" src="../public/camisasvino/vino.png">
      <img class="i1" src="../public/camisasvino/vino.png">
      <img class="i1" src="../public/camisasvino/vino.png">
      <img class="i1" src="../public/camisasvino/vino.png">

      <div class="infantil">



      </div>

    </div>
    <div class="contenedor7" v-else-if="ecuacion === 3">

      <img class="i1" src="../public/camisasmezclilla/Diseño%20sin%20título%20(59).png">
      <img class="i1" src="../public/camisasmezclilla/Diseño%20sin%20título%20(60).png">
      <img class="i1" src="../public/camisasmezclilla/Diseño%20sin%20título%20(61).png">
      <img class="i1" src="../public/camisasmezclilla/Diseño%20sin%20título%20(62).png">

      <div class="infantil">



      </div>

    </div>


  </section>
  <!--  camisas agregadas al catalogo y con botones-->

  <!--    Aqui va la garantia, el envio, dondenos encuentran, etc-->

  <section class="contenedor8">

    <div class="contenedor9">

      <h2 class="text1">Politica de Garantia</h2>

      <p id="uno" class="parrafo2">"En Estampa & Flow, nuestra prioridad es tu completa satisfacción y la excelencia en cada prenda que creamos. Por ello, ofrecemos una garantía de calidad válida por 15 días naturales a partir de tu fecha de compra.

        Esta garantía cubre cualquier defecto de fabricación en la estampa o en la confección de la tela. Si encuentras algún inconveniente, contáctanos con tu comprobante y estaremos encantados de resolverlo, asegurando que mantengas siempre el estilo y la calidad que nos distinguen. Tu confianza es el motor que nos impulsa a seguir creando moda con la mejor actitud y flow."</p>

      <h2 class="text1">Envio</h2>

      <p id="dos" class="parrafo2">En Estampa & Flow, queremos que nuestra esencia llegue a todos los rincones. Nos enorgullece mantener nuestro envío totalmente gratis dentro de todo Uruapan, Michoacán, nuestra casa.

        Pero esto no se detiene aquí: ¡tenemos grandes noticias! Estamos expandiendo nuestras fronteras y orgullosamente anunciamos que estamos integrando envíos a nivel nacional. Ahora, sin importar en qué parte de México te encuentres, podrás lucir nuestros diseños exclusivos con la misma calidad y actitud de siempre. ¡Prepárate, porque el estilo auténtico está a punto de llegar hasta la puerta de tu hogar, sin límites!"</p>

      <h2 class="text1">Precio a Mayoreo</h2>

      <p id="tres" class="parrafo2">"¿Buscas elevar la identidad de tu equipo o negocio? En Estampa & Flow, nos especializamos en potenciar tu imagen profesional mediante soluciones textiles únicas. Contamos con promociones especiales y precios exclusivos en compras de mayoreo, diseñados para ofrecerte la máxima calidad con el estilo que nos define.

        Ya sea para uniformes, eventos o mercadotecnia, garantizamos acabados impecables y diseños que capturan la atención. Al asociarte con nosotros, no solo obtienes productos de primera, sino un aliado estratégico comprometido con tu éxito. ¡Contáctanos hoy mismo para conocer nuestros esquemas de mayoreo y lleva la calidad de tu empresa al siguiente nivel!"</p>

      <h2 class="text1">Medios de pago</h2>

      <p id="cuatro" class="parrafo2">"En Estampa & Flow, queremos que adquirir tus prendas favoritas sea una experiencia cómoda, segura y sin complicaciones. Por ello, ponemos a tu disposición diversos métodos de pago adaptados a tus necesidades:


        Aceptamos transferencias bancarias para mayor rapidez digital, pago con tarjeta de crédito o débito para tu comodidad, y, por supuesto, efectivo si prefieres el trato directo. Nuestra prioridad es brindarte flexibilidad total en cada transacción, garantizando que el proceso sea sencillo, transparente y eficiente. ¡Elige el método que más te acomode y comienza a disfrutar del mejor estilo hoy mismo con nosotros!"</p>


      <h2 class="final">Nuestros materiales</h2>
      <p class="final2">En Estampa & Flow, priorizamos el equilibrio perfecto entre comodidad y resistencia. Por ello, nuestras prendas están confeccionadas con una mezcla premium de 50% algodón y 50% poliéster. Esta composición técnica ha sido seleccionada cuidadosamente para brindarte lo mejor de dos mundos: la suavidad, frescura y transpirabilidad natural del algodón, junto con la durabilidad, resistencia a las arrugas y facilidad de cuidado que ofrece el poliéster. El resultado es una pieza de vestir que mantiene su forma, viveza en los colores y calidad de estampado tras cada lavada. Es el textil ideal para acompañar tu estilo activo, garantizando confort total sin perder nunca esa esencia única.</p>

      <h3 class="parrafo3">RECUERDA QUE TODOS NUESTROS PRODUCTOS SON PERSONALIZABLES</h3>
    </div>

  </section>


  <!--    Aqui va la garantia, el envio, dondenos encuentran, etc-->



</template>

<style scoped>
/*titulo primero*/
.ttitle1{text-align: center; margin: 5vh 0 10vh;}
/*titulo primero*/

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

.contenedor88{border: 1px solid #000000; margin: 5vh 5vw;}
.titulo8{text-align: center;}
.parrafo8{text-align: justify; padding: 2vh 3vw}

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


.title2{display: flex; justify-content: space-evenly;}
h4{border: 1px solid #000000; padding: 2vh 5vw;}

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



/*camisas agregadas al catalogo con botones*/




/*Aqui va la garantia, el envio, dondenos encuentran, etc*/

.parrafo2{

  border: 1px solid #000000;
  border-radius: 1rem;
  margin: 10vh 4vw;
  padding: 2vh 2vw;
  text-align: justify;

}
.text1{
  text-align: center;
}
#uno{background: linear-gradient(#90A1B9, #000000); color: #ffffff;}
#dos{background: linear-gradient(rgba(255,255,255, .1)), url("../public/fondocoleccion/iman2.jpg"); color: #ffffff;}
#tres{background: linear-gradient(rgba(255,255,255, .1)), url("../public/fondocoleccion/iman1.jpg"); color: #ffffff;}
#cuatro{background: linear-gradient(rgba(255,255,255, .1)), url("../public/fondocoleccion/universo.jpg"); color: #ffffff;}

.parrafo3{
  border: 1px solid#000000;
  padding: 5vh 2vw;
  margin: 5vh 5vw;
  text-align: center;
}


.final{text-align: center;}
.final2{text-align: justify; border-radius: 2rem; padding: 5vh 3vw; margin: 5vh 5vw; background-color: #000000; color: #fff}

/*Aqui va la garantia, el envio, dondenos encuentran, etc*/


</style>