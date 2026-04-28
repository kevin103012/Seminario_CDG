import { useState } from "react";
import bcrypt from 'bcryptjs';
/*

recibe la data (correo y contraseña) del formulario y su chamba es comparar si coincide con los datos que tenemos en 
el localStorage y retorna un booleano en caso de ser asi y luego pasamos a la otra pagina :v 


*/
const userAuth = () => {
    // estados 
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // SECCION DE CREACION DE DATOS MANO TMRRRR
    const gastosRealizados = [
        {id:1, descripcion: "Compra en supermercado", monto: 50.75, mes: "Enero"},
        {id:2, descripcion: "Pago de servicios", monto: 120.00, mes: "Enero"},
        {id:3, descripcion: "Cena en restaurante", monto: 30.50, mes: "Febrero"},
        {id:4, descripcion: "Compra de ropa", monto: 80.00, mes: "Febrero"},
        {id:5, descripcion: "Pago de suscripción", monto: 15.00, mes: "Marzo"},
        {id:6, descripcion: "Viaje de fin de semana", monto: 200.00, mes: "Marzo"},
        {id:7, descripcion: "Compra de gadgets", monto: 150.00, mes: "Abril"},
        {id:8, descripcion: "Pago de alquiler", monto: 500.00, mes: "Abril"},
        {id:9, descripcion: "Gastos médicos", monto: 75.00, mes: "Mayo"},
        {id:10, descripcion: "Compra de presente", monto: 20.00, mes: "Febrero"},
        {id:11, descripcion: "Pago de suscripción", monto: 15.00, mes: "Marzo"},
        {id:12, descripcion: "Cena en polleria", monto: 49.50, mes: "Enero"},
        {id:13, descripcion: "Gasolina", monto: 90.50, mes: "Abril"},
        {id:14, descripcion: "Reparación de vehículo", monto: 120.00, mes: "Mayo"},
    ];
    

    localStorage.setItem("gastos", JSON.stringify(gastosRealizados));


    // seccion de creacion del usuario de prueba :v
    const passwordHash = bcrypt.hashSync("admin123", 10);

    const usuarioAlmacenado = {email:"admin@gmail.com", passwordHash: passwordHash};
    localStorage.setItem("usuario",JSON.stringify(usuarioAlmacenado));




    const login = (email: string, password: string) => {
        setLoading(true);
        setError("");

        const usuarioGuardado = localStorage.getItem("usuario");
        if (usuarioGuardado) {
            const { email: emailGuardado, passwordHash: passwordHashGuardado } = JSON.parse(usuarioGuardado);
            if (email === emailGuardado && bcrypt.compareSync(password, passwordHashGuardado)) {
                setLoading(false);
                return true; // autenticación exitosa
            } else {
                setLoading(false);
                setError("Correo o contraseña incorrectos");
                return false; // autenticación fallida
            }
    
    
    }}

        return { login, loading, error };

}


export default userAuth;