import React from 'react';

interface CardStatsProps {
    value: string;
    label: string;
    subLabel?: string;
    imagePath?: string;
    isImageBlock?: boolean;
    isCombined?: boolean;
}

const CardStats: React.FC<CardStatsProps> = ({ value, label, subLabel, imagePath, isImageBlock, isCombined }) => {
    const textBlockClasses = "bg-white text-[#252e36] p-4 text-center h-full flex flex-col justify-center";
    const imageBlockClasses = "relative h-full";

    if (isImageBlock) {
        return (
            <div className="w-1/2 p-0 h-[140px] border-r border-[#c09d5c]">
                <div className={imageBlockClasses}>
                    <img src={imagePath || '/image/default-truck-bottom.jpg'} alt={label} className="w-full h-full object-cover"/>
                </div>
            </div>
        );
    }
    
    if (isCombined) {
        return (
            <div className="w-1/2 p-0 h-[140px] flex flex-col">
                <div className={textBlockClasses + " border-b border-[#c09d5c] p-2"}>
                    <h3 className="text-3xl font-bold">{value}</h3>
                    <p className="text-[10px] uppercase font-semibold leading-tight">{label}</p>
                    {subLabel && <p className="text-[8px] uppercase font-medium leading-tight opacity-70 mt-0.5">{subLabel}</p>}
                </div>
                <div className={imageBlockClasses} style={{ height: '30px' }}>
                     <img src={imagePath || '/image/default-truck-small.jpg'} alt="Вантажівка" className="w-full h-full object-cover"/>
                </div>
            </div>
        );
    }

    return (
        <div className="w-1/2 p-0 h-[140px]">
            <div className={textBlockClasses + " border-b border-r border-[#c09d5c] p-4"}>
                <h3 className="text-4xl font-bold">{value}</h3>
                <p className="text-[10px] uppercase font-semibold leading-tight mt-1">{label}</p>
                {subLabel && <p className="text-[10px] font-medium leading-tight opacity-70">{subLabel}</p>}
            </div>
        </div>
    );
};

const LogisticsPage: React.FC = () => {
    return (
        <div className="font-sans bg-[#252e36] text-white min-h-screen">
            <main>
                
                <section className="px-20 pt-16 pb-20 flex gap-24 items-start justify-center">
                    <div className="w-[300px]">
                        <h2 className="text-3xl font-bold tracking-wide">
                            ГРУЗОПЕРЕВЕЗЕННЯ<br />
                            ПО ЄВРОПІ
                        </h2>
                        <p className="text-sm font-light mt-4 leading-relaxed opacity-80">
                            Країнами Європи, а також Україною,<br />
                            Білоруссю з усіма документами.
                        </p>
                        <button className="mt-8 px-6 py-2 bg-[#c09d5c] text-black text-xs font-semibold uppercase tracking-wider hover:bg-[#a6864d] transition duration-300">
                            ДОКЛАДНІШЕ
                        </button>
                    </div>
                    
                    <div className="relative">
                        <img src="/image/truck.png" alt="Вантажівка" className="w-[300px] h-auto" /> 
                        
                        <div className="absolute top-0 right-[-20px] text-xs font-semibold uppercase tracking-wider">
                            <div className="flex items-center mb-8 opacity-50 cursor-pointer hover:opacity-100 transition duration-300">
                                СЛІД <span className="ml-2">→</span>
                            </div>
                            <div className="flex items-center mt-20 opacity-50 cursor-pointer hover:opacity-100 transition duration-300">
                                ← НАЗАД
                            </div>
                        </div>
                    </div>
                </section>
                
                <hr className="border-t border-[#c09d5c] mx-20 mb-10" />

                <section className="px-20 pb-20">
                    <h2 className="text-xl font-bold tracking-wide mb-8">
                        ПОСЛУГИ
                    </h2>
                    
                    <div className="grid grid-cols-4 gap-4">
                        {Array(8).fill(0).map((_, index) => (
                            <div 
                                key={index}
                                className={`flex flex-col items-center justify-center p-6 text-xs uppercase font-semibold tracking-wide border border-white/10 ${index === 0 ? 'bg-[#c09d5c] text-[#252e36]' : 'bg-transparent text-white/90 hover:bg-white/5 transition duration-300'}`}
                                style={{ height: '100px' }}
                            >
                                <span className="text-xl mb-1">✈</span>
                                <span>АВІАПЕРЕВЕЗЕННЯ</span>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="bg-white/5 px-20 pt-16 pb-20 flex">
                    <div className="w-1/2 pr-20">
                        <div className="border-t border-t-[#c09d5c] w-12 mb-6"></div>
                        <h2 className="text-3xl font-bold tracking-wide mb-6">
                            ПРО КОМПАНІЮ
                        </h2>
                        <p className="text-sm font-light leading-relaxed opacity-80">
                            Lorem Ipsum - это текст-"рыба", часто используемый в печати и вэб-дизайне. Lorem Ipsum является стандартной "рыбой" для текстов на латинице с начала XVI века. В то время некий безымянный печатник создал большую коллекцию размеров и форм шрифтов, используя Lorem Ipsum для распечатки образцов. Lorem Ipsum не только успешно пережил без заметных изменений пять веков, но и перешагнул в электронный дизайн.
                        </p>
                    </div>
                    
                    <div className="w-1/2 flex flex-wrap relative">
                         <div className="absolute inset-0 bg-white/5"></div>

                        <div className="relative z-10 flex flex-wrap w-full h-[280px]">
                            
                            <CardStats 
                                value="48" 
                                label="офісів" 
                                subLabel="В Європі та СНД" 
                            />

                            <CardStats 
                                value="361" 
                                label="вантажівок" 
                                subLabel="Volvo, Scania" 
                                imagePath="/image/trucks1.jpg"
                                isCombined={true}
                            />

                            <CardStats 
                                value="" 
                                label="Вантажівка" 
                                imagePath="/image/trucks1.jpg"
                                isImageBlock={true}
                            />
                            
                            <CardStats 
                                value="1500" 
                                label="співробітників" 
                                subLabel="професіоналів"
                            />
                            
                            <div className="absolute top-0 bottom-0 left-1/2 w-px bg-[#c09d5c] transform -translate-x-1/2 z-20"></div>
                            <div className="absolute left-0 right-0 top-1/2 h-px bg-[#c09d5c] transform -translate-y-1/2 z-20"></div>
                        </div>

                    </div>
                </section>
            </main>
        </div>
    );
};

export default LogisticsPage;