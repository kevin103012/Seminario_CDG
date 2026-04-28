import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import Perfil from "../components/Principal/Perfil";
import Graficos from "../components/Principal/Graficos";
import Gastos from "../components/Principal/Gastos";

/*
    la estructura que se me ocurre es la siguiente un nav con un boton de cerrar sesion + saludo al usuario 
    tiene que haber un panel lateral con opciones de navegacion  , graficos , visualizar gastos , y perfil del usuario y en la parte central el contenido de cada seccion

*/



function Principal() {
    const location = useLocation();
    const user = location.state?.user || "Admin";
    const navigate = useNavigate();

    // ahora como no debo de actualizar la pagina cada que se haga click en alguna de las opciones del menu lateral tengo que trabajar con estados wa 
    const [selectedOption, setSelectedOption] = useState<"perfil" | "graficos" | "gastos" >("perfil");


  return (
    <div id="root-container" className="h-screen w-full  flex flex-col items-center justify-start ">


        <section className="
            w-full h-12 bg-white border-b-2 border-blue-950 flex items-center justify-center
        ">
            <nav className="w-full h-full flex flex-row items-center justify-between bg-transparent text-blue px-5">
                <h1 className="text-lg font-bold ">Bienvenido, {user}</h1>
                <button className="bg-red-600 px-3  text-white font-sans font-semibold py-1 rounded-md hover:border-2 hover:border-blue-950
                 transition-all duration-300 hover:scale-90 hover:text-blue-950 hover:bg-white transition-colors"
                onClick={() => navigate("/")}
                 >Cerrar Sesión</button>
            </nav>
        </section>
            

       {/* barra lateral caumsa :v */}
        < section id="main_content" className="w-full h-full flex flex-row justify-start items-center">


            <aside id="barra_lateral"
                className=" w-[220px] bg-transparent h-full flex flex-col items-center justify-start pt-[10%]  gap-10 border-r-2 border-blue-950"
            >
                <button className="w-[85%] h-12 bg-blue-950 rounded-xl border-2 border-white hover:border-blue-950 hover:scale-105 transition duration-200 
                 text-white font-semibold  hover:bg-white hover:text-blue-950"
                    onClick={() => setSelectedOption("perfil")}
                 >PERFIL</button>
                <button className="w-[85%] h-12 bg-blue-950 rounded-xl border-2 border-white hover:border-blue-950 hover:scale-105 transition duration-200
                 text-white font-semibold hover:bg-white hover:text-blue-950"
                    onClick={() => setSelectedOption("graficos")}
                 >GRAFICOS</button>
                <button className="w-[85%] h-12 bg-blue-950 rounded-xl border-2 border-white hover:border-blue-950 hover:scale-105 transition duration-200
                 text-white font-semibold hover:border-blue-500  hover:bg-white hover:text-blue-950"
                    onClick={() => setSelectedOption("gastos")}
                 >VISUALIZAR GASTOS</button>

            </aside>

            <main id="contenidoComponentes" 
                className="w-full h-full"
            >
                {selectedOption === "perfil" && (
                    <Perfil/>
                )}
                {selectedOption === "graficos" && (
                    <Graficos/>
                )}
                {selectedOption === "gastos" && (
                    <Gastos/>
                )}
            </main>

        </section>   

    </div>
  );
}

export default Principal;
