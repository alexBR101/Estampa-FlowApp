import {createRouter, createWebHistory} from "vue-router";
import a from "./inicio.vue";
import b from "./pagina1.vue";
import c from "./pagina2.vue";


const routes = [

    {
        path:"/", component:a
    },{
        path:"/overzise", component:b
    },{
        path:"/cuadros", component:c
    }

];

const router = createRouter({

    history: createWebHistory(),
    routes

})

export default router;