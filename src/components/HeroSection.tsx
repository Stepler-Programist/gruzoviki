import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="text-white relative z-20">
            <div className="bg-[#c09d5c] text-black flex items-center text-[10px] py-1 px-20">
                <div className="flex space-x-1.5 text-black/50 mr-auto">
                    <span>УКР</span> / 
                    <span className="text-black opacity-100 font-medium">РУС</span> / 
                    <span>ENG</span> / 
                    <span>FR</span>
                </div>
                
                <div className="flex space-x-8 text-[10px] font-semibold">
                    <span className="tracking-wide">8 (800) 123-45-67</span>
                    <span className="tracking-wide">sale@log.ua</span>
                </div>
            </div>

            <nav className="bg-[#252e36] flex items-center py-3 border-t border-white/5 px-20">
                
                <div className="flex items-center space-x-1 border border-[#c09d5c] py-1 px-2 mr-10">
                    <div className="w-5 h-5 rounded-full bg-transparent border border-white/70"></div> 
                    <div className="text-left leading-none">
                        <span className="block text-base font-semibold tracking-wider">КОМПАНІЯ</span>
                        <span className="block text-[8px] tracking-[0.2em] opacity-70 mt-[1px]">ТУТ БУДЕ СЛОГАН</span>
                    </div>
                </div>
                
                <div className="flex items-center text-sm text-white/90 mr-auto">
                    <span className="mr-1.5 text-lg">📍</span>
                    <span className="font-light">Наші офіси</span>
                </div>

                <ul className="flex space-x-8 text-sm uppercase font-normal">
                    <li><a href="/services" className="hover:text-[#c09d5c] transition duration-300">ПОСЛУГИ</a></li>
                    <li><a href="/about" className="hover:text-[#c09d5c] transition duration-300">ПРО КОМПАНІЮ</a></li>
                    <li><a href="/vacancies" className="hover:text-[#c09d5c] transition duration-300">ВАКАНСІЇ</a></li>
                    <li><a href="/contacts" className="hover:text-[#c09d5c] transition duration-300">КОНТАКТИ</a></li>
                </ul>
            </nav>
        </header>
    );
};

const MainBanner: React.FC = () => {
    return (
        <div 
            className="relative h-[80vh] flex flex-col justify-center items-center text-center text-white"
            style={{
                backgroundImage: `url('/image/фон.jpg')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}
        >
            <div className="absolute inset-0 bg-black/60 z-10"></div>
            
            <div className="border border-[#c09d5c] py-8 px-16 max-w-3xl z-20 mt-[-15vh]">
                <h1 className="text-4xl font-bold tracking-[0.2em] m-0 leading-tight">
                    ВАНТАЖНІ ПЕРЕВЕЗЕННЯ
                </h1>
                <p className="text-sm font-light mt-4 leading-relaxed tracking-wider">
                    Перевезення великогабаритних вантажів по Україні та Європі. Повне експедирування, <br />
                    страхування, пакування та зберігання вантажів
                </p>
            </div>
            
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-xl opacity-70 cursor-pointer z-20">
                <span className="w-8 h-8 flex items-center justify-center border border-white rounded-full p-2 leading-none">0</span>
            </div>
        </div>
    );
};

const LogisticsPage: React.FC = () => {
    return (
        <div className="font-sans">
            <Header />
            <MainBanner />
        </div>
    );
};

export default LogisticsPage;