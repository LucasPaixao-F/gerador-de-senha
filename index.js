const btnEl = document.querySelector(".btn");
const inputEl = document.getElementById("input");
const copyIconEl = document.querySelector(".fa-copy");
const alertaContainerEl = document.querySelector(".alerta-container");


btnEl.addEventListener("click", () => {
   criarSenha();
})

copyIconEl.addEventListener("click", () => {
   copiarSenha();
   if (inputEl.value) {
      alertaContainerEl.classList.remove("active");
      setTimeout(() => {
         alertaContainerEl.classList.add("active");
      }, 2000);
   }
})

function criarSenha() {
   const caracteres = "0123456789abcdefghijklmnopqrstuvwxtz!@#$%^&*()_+?: {}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ"
   const tamanhoSenha = 16;
   let senha = "";
   for (let i = 0; i < tamanhoSenha; i++){
      const NumAleatorio = Math.floor(Math.random() * caracteres.length);
      senha += caracteres.substring(NumAleatorio, NumAleatorio + 1);
   }
   inputEl.value = senha;
   alertaContainerEl.innerText = senha + " \ncopiada com sucesso!";
}

function copiarSenha() { 
   inputEl.select();
   inputEl.setSelectionRange(0, 9999);
   navigator.clipboard.writeText(inputEl.value);
   
}