import {createRouter, createWebHistory} from "vue-router";
import about from "../pages/About.vue"
import home from "../pages/Home.vue"

const routes = [

    {
        path: "/",
        name: "Home",
        component: home,
    },

    {
        path: "/about",
        name: "About",
        component: about,
    }
]


export default createRouter({
    history: createWebHistory(),
    routes
})