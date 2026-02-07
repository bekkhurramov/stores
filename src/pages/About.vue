<script setup>
import { useCounter } from '../stores/index.js'
const counter = useCounter()
</script>

<template>
  <div class="min-h-[400px] flex flex-col items-center justify-center p-8 bg-slate-50 border border-slate-200 rounded-3xl shadow-xl text-slate-800">
    <div class="text-center space-y-6">
      <div class="inline-block p-3 bg-indigo-100 rounded-2xl text-indigo-600 mb-2">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>

      <h1 class="text-2xl font-bold">Ma'lumot sahifasi</h1>
      <p class="text-slate-500 max-w-xs mx-auto">Bu yerda siz Pinia store'dagi ma'lumotni boshqa sahifada ham sinxron ekanligini ko'rishingiz mumkin.</p>

      <div class="flex items-center justify-center gap-4 bg-white p-4 rounded-3xl shadow-sm border border-slate-100">
        <button @click="counter.decrement()" class="px-4 py-2 hover:bg-red-50 text-red-500 rounded-xl transition-colors font-bold text-xl">−</button>
        <span class="text-3xl font-bold w-12">{{ counter.counter }}</span>
        <button @click="counter.increment()" class="px-4 py-2 hover:bg-green-50 text-green-500 rounded-xl transition-colors font-bold text-xl">+</button>
      </div>

      <router-link
          to="/"
          class="flex items-center justify-center gap-2 text-indigo-600 font-semibold hover:underline transition-all"
      >
        ← Uyga qaytish
      </router-link>
    </div>
  </div>
</template>