 
 
 
import { useNavigate } from 'react-router-dom';
import  userAuth  from '../hooks/userAuth';
 
 
 
 
 
 
 
function Login() {

    // extraemos la función de login y los estados de loading y error desde el hook personalizado userAuth
    const { login, loading, error } = userAuth();
    const navigate = useNavigate();

    const handleLogin = () => {
        // obtenemos los valores de los inputs de correo y contraseña
        const emailInput = document.getElementById('inpEmail') as HTMLInputElement;
        const passwordInput = document.getElementById('inpPassword') as HTMLInputElement;
        
        
        if(!emailInput || !passwordInput) {
            console.error("No se encontraron los elementos de correo o contraseña");
            return;
        }
        
        const email = emailInput.value;
        const password = passwordInput.value;

        
        const response =  login(email, password);

        if (response) {
            // redirigir a la página de inicio o dashboard
            alert("Inicio de sesión exitoso");
            navigate("/Principal", {state:{user: "admin"}});
        } else {
            // mostrar mensaje de error
            alert("Correo o contraseña incorrectos");
        }

    }



    return(

        <>
        
           <div
           className="max-w-[330px] min-h-[380px] bg-white m-auto mt-20 p-5 rounded-lg flex flex-col items-center justify-start gap-5 ring-2 ring-blue-950/90"
           >
            <h1 className="text-xl font-bold text-blue-950">INICIE SESION</h1>
                <div id="form_user"
                    className="w-full h-auto flex mt-7 flex-col items-start justify-start"
                >
                    <label htmlFor="email" 
                            className="font-sans font-semibold text-md"
                        >Correo</label>
                    <input type="email" id='inpEmail'
                    placeholder="Ingrese su correo"
                    className="w-[90%] h-8  outline-none hover:border-b-2 focus:border-blue-950 transition duration-300"
                    />

                    <label htmlFor="password"
                            className="font-sans font-semibold text-md mt-6"
                    >Contraseña</label>
                    <input type="password" id='inpPassword'
                    placeholder="Ingrese su contraseña"
                    className="w-[90%] h-8  outline-none hover:border-b-2 focus:border-blue-950 transition duration-300"
                    />

                    
                </div>
                <button 
                        className="min-w-[200px] mt-5 h-12 bg-blue-950 text-white text-center font-sans font-semibold rounded-lg
                            hover:border-2 hover:border-blue-950 transition duration-150 hover:bg-transparent hover:text-blue-950 hover:scale-105
                        "
                        onClick={handleLogin}
                    >
                        INGRESAR
                    </button>
           </div>

        </>
    )

};


export default Login;