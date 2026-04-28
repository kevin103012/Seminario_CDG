
import { ChartBarLabel } from "../Graficos/ChartBarLabel";


const Graficos = () => {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center">   
            <h1 className="text-2xl font-bold text-blue-950">Gráficos de Gastos</h1>
            <ChartBarLabel />
        </div>
    )
} 


export default Graficos;