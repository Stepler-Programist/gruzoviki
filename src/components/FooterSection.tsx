import React from 'react';

const FooterSection: React.FC = () => { 
    
    const mapBackgroundUrl = '/image/фон2.png'; 

    return (
        <div className="w-full font-sans">
            
            <section 
                className="w-full h-96 relative bg-gray-600 bg-cover bg-center" 
                style={{ 
                    backgroundImage: `url(${mapBackgroundUrl})`,
                    filter: 'grayscale(100%) brightness(50%)' 
                }}
            >
                <div className="absolute inset-0 bg-black opacity-30"></div>
                
                <div 
                    className="absolute" 
                    style={{ top: '48%', left: '49%', transform: 'translate(-50%, -100%)' }}
                >
                    <div className="w-6 h-6 rounded-full bg-red-600 border-4 border-white shadow-lg"></div>
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-t-[8px] border-l-[4px] border-r-[4px] border-t-red-600 border-l-transparent border-r-transparent"></div>
                </div>
            </section>

            <footer className="w-full bg-[#b89f66] text-[#252e36] p-8">
                <div className="max-w-7xl mx-auto flex justify-between items-center text-xs font-semibold">
                    
                    <div className="flex items-center space-x-10">
                        <div className="flex items-center space-x-2 opacity-70">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#252e36" strokeWidth="1.5" className="opacity-90">
                                <circle cx="12" cy="12" r="10" />
                                <circle cx="12" cy="12" r="5" />
                            </svg>
                            <span className="uppercase text-lg tracking-widest font-bold">Company</span>
                        </div>

                        <div className="flex space-x-6">
                            <div className="opacity-80">
                                <p>123456, Санкт-Петербург, Невский пр-кт 127</p>
                                <p>sales@blog.ru</p>
                            </div>
                            <div className="opacity-80">
                                <p>+7 (812) 344 96-65</p>
                                <p>+7 (812) 355 98-65</p>
                            </div>
                        </div>
                    </div>

                    <div className="text-right opacity-70">
                        <p>Розроблено. D.E.N.Ru</p>
                    </div>
                </div>
            </footer>
            
        </div>
    );
};

export default FooterSection; 