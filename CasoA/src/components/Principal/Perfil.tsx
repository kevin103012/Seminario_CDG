
import perfilImg from '../../img/perfil.jpeg';
import githubIcon from '../../img/github.png';
import linkedinIcon from '../../img/linkedin.png';
import instagramIcon from '../../img/instagram.png';



const Perfil = () => {
    return (
        <div className="w-full h-full flex flex-col items-center justify-start pt-12 gap-10">

            <h1 className=" w-full text-2xl font-bold text-blue-950 text-center">Perfil del Usuario</h1>

            <section className="w-[60%] h-[500px] bg-white border-2 border-blue-950 rounded-lg  flex flex-row ">
                <div className='w-[49%] h-full flex flex-col items-center justify-start pt-10'>
                    <img src={perfilImg} alt="Perfil"  
                        className='w-[40%] rounded-2xl'
                    />
                    <h2 className="text-xl font-semibold text-blue-950 mt-4">John Doe</h2>
                    <p className="text-lg text-gray-700 mt-2">Ingeniero de Software</p>
                    <nav className='mt-5 flex flex-row items-center justify-center gap-5'>
                        <a href="#" className="text-blue-950 hover:underline">
                            <img src={githubIcon} alt="GitHub" className="w-8 h-8" />
                        </a>
                        <a href="#" className="text-blue-950 hover:underline">
                            <img src={linkedinIcon} alt="LinkedIn" className="w-8 h-8" />
                        </a>
                        <a href="#" className="text-blue-950 hover:underline">
                            <img src={instagramIcon} alt="Instagram" className="w-8 h-8 " />
                        </a>
                    </nav>

                </div> 
                <div className='w-[49%] h-full flex flex-col items-center justify-start pt-12'>
                        <h1 className="text-xl text-center font-semibold text-blue-950">Información Adicional</h1>
                        <p className="text-lg text-gray-800 mt-5 text-left">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt 
                            ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididuntLorem ipsum dolor sit amet, tempor incididunt</p>
                </div>
            </section>
        </div>
    )
}           

export default Perfil;