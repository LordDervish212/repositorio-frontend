const URL = "http://localhost:3000/alumnos";

const contenedor = document.getElementById("contenedor-alumnos");

const formulario = document.getElementById("form-alumno");

async function cargarAlumnos() {

    const respuesta = await fetch(URL);

    const alumnos = await respuesta.json();

    contenedor.innerHTML = "";

    alumnos.forEach(alumno => {

        contenedor.innerHTML += `

        <div class="card">

            <img src="${alumno.imagen}" width="120">

            <h3>${alumno.nombre} ${alumno.apellido}</h3>

            <p>Legajo: ${alumno.legajo}</p>

            <button onclick="eliminarAlumno(${alumno.id})">
                Eliminar
            </button>

        </div>

        `;

    });

}

formulario?.addEventListener("submit", agregarAlumno);

async function agregarAlumno(e){

    e.preventDefault();

    const alumno = {

        nombre: nombre.value,

        apellido: apellido.value,

        fechaAlta: fechaAlta.value,

        imagen: imagen.value

    };

    await fetch(URL,{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify(alumno)

    });

    formulario.reset();

    cargarAlumnos();

}

async function eliminarAlumno(id){

    await fetch(`${URL}/${id}`,{

        method:"DELETE"

    });

    cargarAlumnos();

}

if(contenedor){

    cargarAlumnos();

}