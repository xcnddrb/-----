import { createRouter, createWebHistory } from 'vue-router';
import login from '@/views/login.vue';
import Child from '@/views/Child.vue';
const routes = [
    {path:'/',redirect:'/login'},
    {path:'/login',component: login},
    {path: '/child',component:Child},
]
const router = createRouter(
    {
        history: createWebHistory(),
        routes,
    }
)
export default router