// const button = document.getElementById("botao")
// const img = document.getElementById("foto")

// async function mudarfoto(){
//   let response = await fetch("https://dog.ceo/api/breeds/image/random")
//   let data = await response.json();
//   console.log(data.message)
//   img.src = data.message
// }

// button.addEventListener("click", mudarfoto);



// const button = document.getElementById("botao")
// const div = document.getElementById("exibirnomes")
// const div1 = document.getElementById("exibirtelefone")

// async function nomeemail(){
//   let response = await fetch("https://jsonplaceholder.typicode.com/users/ID")
//   let data = await response.json();
  
//   let primeiro = data.slice(0, 15);

//   for(let i =0; i< primeiro.length; i++)
//   {
//     div.innerHTML += primeiro[i].name
//     div1.innerHTML += primeiro[i].telefone
//   }
// }

// button.addEventListener("click", nomeemail);



// async function Mostrar() {
//     let response =
//     await fetch("https://jsonplaceholder.typicode.com/users");
//     let data = await response.json();

//     let nomes = document.getElementById("nomes");
//     nomes.innerText = data.map(user => user.name).join('\n');
// }
// let btn = document.getElementById("btn-carregar");
// btn.addEventListener("click", Mostrar);



// function exibir() {
//   for (let i = 0; i <= 4; i++) {
//     let liT = document.createElement("li");
//     liT.textContent = titulos[i];
//     listaTitulos.appendChild(liT);

//     let liC = document.createElement("li");
//     liC.textContent = corpos[i];
//     listaCorpos.appendChild(liC);
//   }
// }

// let listaTitulos = document.getElementById("lista-titulos");
// let listaCorpos = document.getElementById("lista-corpos");

// let titulos = [];
// let corpos = [];

// let botao = document.getElementById("botao");
// botao.addEventListener("click", carregarUsuarios);



// async function carregarUsuarios() {
//   let response = await fetch("https://jsonplaceholder.typicode.com/users");
//   let data = await response.json();

//   for (let objeto of data) {
//     nomes.push(objeto.name);
//   }

//   console.log(nomes);

//   exibir();
// }

// function exibir() {
//   for (let nome of nomes) {
//     let li = document.createElement("li");
//     li.textContent = nome;
//     listaNomes.appendChild(li);
//   }
// }

// let nomes = [];

// let listaNomes = document.getElementById("lista-nomes");
// let botao = document.getElementById("botao");
// botao.addEventListener("click", carregarUsuarios);



// async function carregarUsuario() {
//   let response = await fetch("https://jsonplaceholder.typicode.com/users");
//   let data = await response.json();

//   let id = Number(inputID.value);

//   let usuario = data.find((u) => u.id === id);

//   if (!usuario) {
//     alert("Usuário não encontrado");
//     return;
//   }

//   console.log(`${usuario.name}
// ${usuario.phone}`);

//   exibir(usuario);
// }

// function exibir(usuario) {
//   nomeExibir.textContent = usuario.name;
//   telefoneExibir.textContent = usuario.phone;
// }

// let inputID = document.getElementById("input-id");
// let botao = document.getElementById("botao");
// let nomeExibir = document.getElementById("nome");
// let telefoneExibir = document.getElementById("telefone");

// botao.addEventListener("click", carregarUsuario);



// let listaUsuarios = document.getElementById("lista-usuarios");
// let infos = document.getElementById("infos");

// carregarUsuarios();

// async function carregarUsuarios() {
//   let response = await fetch("https://jsonplaceholder.typicode.com/users");
//   let data = await response.json();

//   for (let objeto of data) {
//     let li = document.createElement("li");
//     li.textContent = objeto.name;

//     li.addEventListener("click", () => {
//       exibirInfos(objeto);

//       console.log(`${objeto.name}
// ${objeto.email}
// ${objeto.company.name}`);
//     });

//     listaUsuarios.appendChild(li);
//   }

//   console.log(data);
// }

// function exibirInfos(objeto) {
//   infos.innerHTML = `
//   <p>Email: ${objeto.email}</p>
//   <p>Telefone: ${objeto.phone}</p>
//   <p>Empresa: ${objeto.company.name}</p>`;
// }



// let inputTitulo = document.getElementById("input-titulo");
// let post = document.getElementById("post");

// let data = [];

// carregarPosts();

// async function carregarPosts() {
//   let response = await fetch("https://jsonplaceholder.typicode.com/posts");
//   data = await response.json();

//   mostrarPosts(data);

//   console.log(data);
// }

// function mostrarPosts(data) {
//   post.innerHTML = "";

//   for (let objeto of data) {
//     post.innerHTML += `<p>Título: ${objeto.title}</p>
//     <p>Post: ${objeto.body}</p>
//     <br></br>`;
//   }
// }

// inputTitulo.addEventListener("input", () => {
//   let texto = inputTitulo.value.toLowerCase();

//   let filtrados = data.filter((objeto) =>
//     objeto.title.toLowerCase().includes(texto)
//   );

//   mostrarPosts(filtrados);
// });



// let botao = document.getElementById("botao");
// let inputID = document.getElementById("input-id");
// let card = document.getElementById("card");

// botao.addEventListener("click", carregarUsuario);

// async function carregarUsuario() {
//   card.style.display = "flex";
//   card.innerHTML = `<p>Carregando...</p>`;

//   try {
//     let response = await fetch("https://jsonplaceholder.typicode.com/users");
//     let data = await response.json();

//     console.log(data);

//     exibirUsuario(data);
//   } catch (erro) {
//     card.innerHTML = "<p>Erro ao carregar dados</p>";
//   }
// }

// function exibirUsuario(data) {
//   let id = inputID.value.trim();

//   if (id === "") {
//     alert("Digite um ID");
//     card.style.display = "none";
//     return;
//   }

//   id = Number(id);
//   inputID.value = "";

//   let usuario = data.find((u) => u.id === id);

//   if (!usuario) {
//     card.style.display = "none";
//     alert("Usuário não encontrado");
//     return;
//   }

//   card.style.display = "flex";

//   card.innerHTML = `
//     <p>Nome: ${usuario.name}</p>
//     <p>Email: ${usuario.email}</p>
//     <p>Cidade: ${usuario.address.city}</p>`;
// }



// let botao = document.getElementById("botao");
// let p = document.getElementById("erro");

// botao.addEventListener("click", carregarUsuarios);

// async function carregarUsuarios() {
//   try {
//     let response = await fetch("https://jsonpaceholder.typicode.com/posts");
//     let data = await response.json();
//   } catch (erro) {
//     p.textContent = `Erro ao carregar dados -->
// ${erro}`;
//   }
// }



// let inputTexto = document.getElementById("input-texto");
// let post = document.getElementById("post");
// let data = [];

// carregarPosts();

// async function carregarPosts() {
//   try {
//     let response = await fetch("https://jsonplaceholder.typicode.com/posts");
//     data = await response.json();

//     console.log(data);

//     exibirPosts(data);
//   } catch (error) {
//     post.innerHTML = `
//     <p>${error}</p>`;
//   }
// }

// function exibirPosts(data) {
//   post.innerHTML = "";

//   for (let objeto of data) {
//     post.innerHTML += `
//         <h4><strong>Título:</strong> ${objeto.title}</h4>
//         <p><strong>Post:</strong> ${objeto.body}</p>
//         <br>`;
//   }
// }

// inputTexto.addEventListener("input", () => {
//   let texto = inputTexto.value.toLowerCase();

//   let filtrados = data.filter((objeto) =>
//     objeto.body.toLowerCase().includes(texto),
//   );

//   exibirPosts(filtrados);
// });



// let listaCEP = document.getElementById("lista-cep");
// let inputCEP = document.getElementById("input-cep");
// let botao = document.getElementById("botao");

// botao.addEventListener("click", () => {
//   let cep = inputCEP.value.trim();
//   carregarCEP(cep);
// });

// async function carregarCEP(cep) {
//   try {
//     let response = await fetch(
//       `https://corsproxy.io/?https://viacep.com.br/ws/${cep}/json/`,
//     );
//     let data = await response.json();

//     console.log(data);

//     exibirCEP(data);
//   } catch (error) {
//     console.log(error);
//   }
// }

// function exibirCEP(data) {
//   listaCEP.innerHTML = `
//     <li><strong>Rua: </strong>${data.logradouro}</li>
//     <li><strong>Bairro: </strong>${data.bairro}</li>
//     <li><strong>Cidade: </strong>${data.localidade}</li>`;
// }
 

// let inputNome = document.getElementById("input-nome");
// let inputEmail = document.getElementById("input-email");
// let botao = document.getElementById("botao");

// botao.addEventListener("click", enviarDados);

// async function enviarDados() {
//   let dados = {
//     name: inputNome.value,
//     email: inputEmail.value,
//   };

//   try {
//     let response = await fetch("https://jsonplaceholder.typicode.com/users", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(dados),
//     });
//     let data = await response.json();

//     console.log(data);
//   } catch (error) {
//     console.log(error);
//   }
// }

 

// let inputUsuario = document.getElementById("input-usuario");
// let listaUsuarios = document.getElementById("lista-usuarios");
// let infos = document.getElementById("infos");
// let data = [];

// carregarUsuarios();

// async function carregarUsuarios() {
//   try {
//     infos.innerHTML = "Loading...";

//     let response = await fetch("https://jsonplaceholder.typicode.com/users");
//     data = await response.json();

//     console.log(data);

//     exibirUsuarios(data);
//   } catch (error) {
//     infos.innerHTML = "Erro ao carregar dados.";
//     console.log(error);
//   }
// }

// function exibirUsuarios(data) {
//   listaUsuarios.innerHTML = "";
//   infos.innerHTML = "";

//   for (let objeto of data) {
//     let li = document.createElement("li");
//     li.textContent = objeto.name;
//     listaUsuarios.appendChild(li);

//     li.addEventListener("click", () => {
//       infos.innerHTML = `
//         <p><strong>Nome: </strong>${objeto.name}</p>
//         <p><strong>Email: </strong>${objeto.email}</p>
//         <p><strong>Telefone: </strong>${objeto.phone}</p>
//         <p><strong>Empresa: </strong>${objeto.company.name}</p>
//         <p><strong>Website: </strong>${objeto.website}</p>`;
//     });
//   }
// }

// inputUsuario.addEventListener("input", () => {
//   let usuario = inputUsuario.value.toLowerCase();

//   let filtrados = data.filter((objeto) =>
//     objeto.name.toLowerCase().includes(usuario),
//   );

//   exibirUsuarios(filtrados);
// });