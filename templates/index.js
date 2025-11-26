// --- 1. Aplicación de Lista de Tareas ---
document.addEventListener("DOMContentLoaded", function () {
  const contenedor = document.createElement("div");
  contenedor.style.textAlign = "center";
  contenedor.style.fontFamily = "Verdana, sans-serif"; // Estilo mejorado
  contenedor.style.margin = "20px";
  document.body.appendChild(contenedor);

  const titulo = document.createElement("h2");
  titulo.textContent = "🚀 Lista de Tareas"; // Texto mejorado
  contenedor.appendChild(titulo);

  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = "Escribe una tarea..."; // Texto mejorado
  input.style.padding = "8px"; // Estilo mejorado
  input.style.border = "1px solid #ccc";
  input.style.borderRadius = "4px";
  input.style.width = "200px";
  contenedor.appendChild(input);

  const boton = document.createElement("button");
  boton.textContent = "Agregar tarea";
  boton.style.marginLeft = "10px"; // Espaciado mejorado
  boton.style.padding = "8px 15px"; // Estilo mejorado
  boton.style.backgroundColor = "#4CAF50"; // Estilo mejorado
  boton.style.color = "white"; // Estilo mejorado
  boton.style.border = "none";
  boton.style.borderRadius = "4px";
  boton.style.cursor = "pointer";
  contenedor.appendChild(boton);

  const error = document.createElement("p");
  error.style.color = "firebrick"; // Color mejorado
  error.style.minHeight = "20px";
  contenedor.appendChild(error);

  const lista = document.createElement("ul");
  lista.style.listStyleType = "none";
  lista.style.padding = "0";
  lista.style.maxWidth = "300px";
  lista.style.margin = "10px auto";
  contenedor.appendChild(lista);

  boton.addEventListener("click", agregarTarea);

  function agregarTarea() {
    const texto = input.value.trim();
    if (texto === "") {
      error.textContent = "⚠️ No puedes agregar una tarea vacía.";
      return;
    }
    error.textContent = "";

    const li = document.createElement("li");
    li.textContent = texto;
    li.style.textAlign = "left"; // Estilo para la lista
    li.style.padding = "8px";
    li.style.borderBottom = "1px dashed #eee";
    li.style.cursor = "pointer";

    li.addEventListener("click", function () {
      if (li.style.textDecoration === "line-through") {
        li.remove();
      } else {
        li.style.textDecoration = "line-through";
        li.style.color = "gray";
      }
    });

    lista.appendChild(li);
    input.value = "";
  }
});

// --- 2. Aplicación de Contador ---
document.addEventListener("DOMContentLoaded", function () {
  const contenedor = document.createElement("div");
  contenedor.style.textAlign = "center";
  contenedor.style.fontFamily = "Verdana, sans-serif";
  contenedor.style.margin = "20px";
  document.body.appendChild(contenedor);

  const numero = document.createElement("h2");
  numero.textContent = "0";
  numero.style.fontSize = "50px"; // Estilo mejorado
  numero.style.marginBottom = "10px";
  contenedor.appendChild(numero);

  // Objeto de estilos para botones
  const estilosBoton = {
    padding: "10px 20px",
    margin: "5px",
    fontSize: "18px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold"
  };

  const btnMas = document.createElement("button");
  btnMas.textContent = "+";
  Object.assign(btnMas.style, estilosBoton);
  btnMas.style.backgroundColor = "#2196F3"; // Color mejorado
  btnMas.style.color = "white";

  const btnMenos = document.createElement("button");
  btnMenos.textContent = "−";
  Object.assign(btnMenos.style, estilosBoton);
  btnMenos.style.backgroundColor = "#FF9800"; // Color mejorado
  btnMenos.style.color = "white";

  const btnReset = document.createElement("button");
  btnReset.textContent = "Reset";
  Object.assign(btnReset.style, estilosBoton);
  btnReset.style.backgroundColor = "#f44336"; // Color mejorado
  btnReset.style.color = "white";

  contenedor.appendChild(btnMas);
  contenedor.appendChild(btnMenos);
  contenedor.appendChild(btnReset);

  let valor = 0; // Nombre de variable original

  function actualizarColor() { // Nombre de función original
    if (valor > 0) numero.style.color = "green";
    else if (valor < 0) numero.style.color = "red";
    else numero.style.color = "black";
  }

  btnMas.addEventListener("click", function () {
    valor++;
    numero.textContent = valor;
    actualizarColor();
  });

  btnMenos.addEventListener("click", function () {
    valor--;
    numero.textContent = valor;
    actualizarColor();
  });

  btnReset.addEventListener("click", function () {
    valor = 0;
    numero.textContent = valor;
    actualizarColor();
  });
});

// --- 3. Aplicación de Catálogo de Productos ---
document.addEventListener("DOMContentLoaded", function () {
  const contenedor = document.createElement("div");
  contenedor.style.fontFamily = "Verdana, sans-serif";
  contenedor.style.textAlign = "center";
  contenedor.style.margin = "20px";
  document.body.appendChild(contenedor);

  const titulo = document.createElement("h2");
  titulo.textContent = "🛍️ Catálogo de productos"; // Texto mejorado
  contenedor.appendChild(titulo);

  const input = document.createElement("input"); // Nombre de variable original
  input.type = "text";
  input.placeholder = "Buscar producto...";
  input.style.padding = "8px";
  input.style.border = "1px solid #ccc";
  input.style.borderRadius = "4px";
  input.style.width = "250px";
  contenedor.appendChild(input);

  const productos = [
    { nombre: "Camisa", precio: 30000 },
    { nombre: "Pantalón", precio: 50000 },
    { nombre: "Zapatos", precio: 80000 },
    { nombre: "Gorra", precio: 15000 },
    { nombre: "Chaqueta", precio: 90000 }
  ];

  const listaProductos = document.createElement("div"); // Nombre de variable original
  listaProductos.style.marginTop = "20px";
  listaProductos.style.display = "flex"; // Estilo Flexbox mejorado
  listaProductos.style.flexWrap = "wrap";
  listaProductos.style.justifyContent = "center";
  contenedor.appendChild(listaProductos);

  const contador = document.createElement("p"); // Nombre de variable original
  contador.textContent = "🛒 Carrito: 0 productos";
  contador.style.fontSize = "18px";
  contador.style.marginTop = "15px";
  contenedor.appendChild(contador);

  let carrito = 0; // Nombre de variable original

  function mostrarProductos(filtro = "") { // Nombre de función original
    listaProductos.innerHTML = "";
    const filtrados = productos.filter(p =>
      p.nombre.toLowerCase().includes(filtro.toLowerCase())
    );

    if (filtrados.length === 0) {
      listaProductos.textContent = "No hay productos que coincidan con la búsqueda.";
      listaProductos.style.color = "#666";
      return;
    }

    filtrados.forEach(p => {
      const card = document.createElement("div");
      card.className = "product-card";
      card.style.border = "1px solid #ddd"; // Estilo mejorado
      card.style.borderRadius = "8px";
      card.style.boxShadow = "2px 2px 5px rgba(0,0,0,0.1)";
      card.style.margin = "10px";
      card.style.padding = "15px";
      card.style.width = "180px";
      card.style.background = "#fff";

      const nombre = document.createElement("p");
      nombre.textContent = p.nombre;
      nombre.style.fontWeight = "bold";
      nombre.style.margin = "0 0 5px 0";
      card.appendChild(nombre);

      const precio = document.createElement("p");
      // Se mantiene la funcionalidad de mostrar el precio, con formato de miles
      precio.textContent = "$" + p.precio.toLocaleString('es-CO'); 
      precio.style.color = "#007bff";
      precio.style.margin = "0 0 10px 0";
      card.appendChild(precio);

      const btn = document.createElement("button");
      btn.textContent = "Agregar al carrito";
      btn.style.padding = "8px 12px"; // Estilo mejorado
      btn.style.backgroundColor = "#007bff";
      btn.style.color = "white";
      btn.style.border = "none";
      btn.style.borderRadius = "4px";
      btn.style.cursor = "pointer";

      btn.addEventListener("click", function () {
        carrito++;
        contador.textContent = "🛒 Carrito: " + carrito + " productos";
      });
      card.appendChild(btn);
      listaProductos.appendChild(card);
    });
  }

  input.addEventListener("input", function () {
    mostrarProductos(input.value);
  });

  mostrarProductos();
});