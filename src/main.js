import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'
import Inicio from './views/Inicio.vue'
import { padroes } from './padroes.js'
import './estilo.css'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'inicio', component: Inicio },
    { path: '/bncc', redirect: '/bncc/6' },
    { path: '/bncc/:ano(6|7|8|9)', name: 'bncc', component: () => import('./views/Bncc.vue') },
    ...padroes.map((p) => ({ path: `/padroes/${p.slug}`, name: p.id, component: p.tela })),
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, from, salvo) {
    if (salvo) return salvo
    if (to.hash) {
      const alvo = document.getElementById(to.hash.slice(1))
      if (alvo) {
        alvo.focus({ preventScroll: true })
        return { el: alvo, top: 16 }
      }
    }
    if (to.path !== from.path) return { top: 0 }
  },
})

const app = createApp(App).use(router)
router.isReady().then(() => app.mount('#app'))
