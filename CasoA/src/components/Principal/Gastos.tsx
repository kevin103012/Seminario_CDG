
import { useEffect, useState } from "react";

type Gasto = {
    id:number;
    descripcion: string;
    monto: number;
    mes: string;
};


const data = localStorage.getItem("gastos");
const gastos = data ? JSON.parse(data) : [];

const gastosFiltrados = gastos.map((gastos: any) => ({
    descripcion: gastos.descripcion,
    mes: gastos.mes,
    monto: gastos.monto,

}))    




const Gastos = () => {

    const [gastos, setGastos] = useState<Gasto[]>([]);

    useEffect(() => {
        const data = localStorage.getItem("gastos");
        const parsed = data ? JSON.parse(data) : [];
        setGastos(parsed);
    }, []);



    return (
        <div className="w-full h-full ">

            {/* Aqui ira una tablita , como tu flaca JAJAJAJA  ._.*/}

            <section className="flex w-full flex-col justify-center items-center gap-5">

                <h1 className="text-2xl font-bold text-blue-950 mt-10">Tabla de Gastos</h1>
                <table className="w-[80%] border-collapse border border-gray-300">
                    <thead>
                        <tr>
                            <th className="border border-blue-950 p-2">Descripcion</th>
                            <th className="border border-blue-950 p-2">Mes</th>
                            <th className="border border-blue-950 p-2">Monto</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* Filas de la tabla de gastos */}
                        {gastos.map((gasto) => (
                            <tr key={gasto.id} className="text-center border-t"> 
                                <td className="border border-blue-950 p-2">{gasto.descripcion}</td>
                                <td className="border border-blue-950 p-2">{gasto.mes}</td>
                                <td className="border border-blue-950 p-2">${gasto.monto.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

        </div>
    )
};


export default Gastos;
        