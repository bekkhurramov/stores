<script setup>
import { useCounter } from '../stores/index.js'
const counter = useCounter()
</script>

<template>
  <div class="min-h-[400px] flex flex-col items-center justify-center p-8 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-3xl shadow-2xl text-white overflow-hidden relative">
    <!-- Orqa fondagi bezak elementlari -->
    <div class="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
    <div class="absolute -bottom-10 -right-10 w-40 h-40 bg-pink-300/20 rounded-full blur-3xl"></div>

    <div class="z-10 text-center">
      <h1 class="text-sm font-bold uppercase tracking-widest opacity-80 mb-2">Asosiy Sahifa</h1>
      <p class="text-4xl font-black mb-8 drop-shadow-md">Counter Pro</p>

      <div class="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl shadow-inner flex items-center gap-6">
        <!-- Kamaytirish tugmasi -->
        <button
            @click="counter.decrement()"
            class="w-12 h-12 flex items-center justify-center bg-white/20 hover:bg-white/30 active:scale-90 transition-all rounded-xl border border-white/30 text-2xl font-bold"
        >
          −
        </button>

        <!-- Qiymat ko'rinishi -->
        <div class="flex flex-col">
          <span class="text-5xl font-mono font-bold min-w-[80px] leading-none">
            {{ counter.counter }}
          </span>
          <span class="text-[10px] uppercase mt-1 opacity-60">Joriy qiymat</span>
        </div>

        <!-- Oshirish tugmasi -->
        <button
            @click="counter.increment()"
            class="w-12 h-12 flex items-center justify-center bg-indigo-600 hover:bg-indigo-500 active:scale-90 transition-all rounded-xl shadow-lg border border-indigo-400 text-2xl font-bold"
        >
          +
        </button>
      </div>

      <!-- Navigatsiya -->
      <router-link
          to="/about"
          class="inline-block mt-10 px-6 py-2 bg-black/20 hover:bg-black/40 backdrop-blur-sm rounded-full text-sm font-medium border border-white/10 transition-colors"
      >
        About sahifasiga o'tish →
      </router-link>
    </div>
  </div>
</template>