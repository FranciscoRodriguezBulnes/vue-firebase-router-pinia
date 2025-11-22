<template>
  <div>
    <h1>Register</h1>
    <form @submit.prevent="handleSubmit">
      <input
        type="email"
        placeholder="Ingresa email"
        v-model.trim="email"
      />
      |
      <input
        type="password"
        placeholder="Ingresa contraseña"
        v-model.trim="password"
      />
      |
      <button type="submit" :disabled="userStore.loadingUser">Crear usuario</button>
    </form>
    <!-- <button @click="usuario.registerUser('Frbacsa@gmail.com')">Ingresar</button> -->
  </div>
</template>

<script setup>
// import { setLogLevel } from "firebase/app";
import { ref } from "vue";
import { useUserStore } from "../stores/user";

const userStore = useUserStore();

const email = ref("");
const password = ref("");
// import { useUserStore } from "../stores/user";
// const usuario = useUserStore();

const handleSubmit = async () => {
  if (!email.value || password.value.length < 6) {
    return alert("Te has olvidado de rellenar los datos");
  }

  await userStore.registerUser(email.value, password.value);
};
</script>
