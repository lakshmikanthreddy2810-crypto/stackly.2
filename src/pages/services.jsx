import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Header from "../Header";
import Footer from "../Footer";
import servicesHero from "../assets/serviceshero.mp4";
import awardsImg from "../assets/awards.jpg";
import { useLanguage } from "../LanguageContext";

export default function Services({ darkTheme, setDarkTheme }) {
    const { t } = useLanguage();
    
    useEffect(() => {
        AOS.init({ duration: 1000, once: false });
    }, []);
    return (
        <>
            <Header darkTheme={darkTheme} setDarkTheme={setDarkTheme} />
            {/* Hero Section */}
            <section className={`relative w-full h-screen flex items-center justify-center overflow-hidden ${darkTheme ? 'bg-black' : ''}`} data-aos="fade-up">
                <video
                    className="absolute inset-0 w-full h-full object-cover z-0"
                    src={servicesHero}
                    autoPlay
                    loop
                    muted
                    playsInline
                />
                <div className="absolute inset-0 bg-black bg-opacity-60 z-10"></div>
                <div className="relative z-20 flex flex-col items-center justify-center text-center w-full px-4">
                    <h1 className={`text-4xl md:text-6xl font-extrabold mb-2 drop-shadow-lg ${darkTheme ? 'text-white' : 'text-[#a259c6]'}`}>{t('ourServices')}</h1>
                    <p className={`text-lg md:text-xl mb-2 max-w-2xl mx-auto drop-shadow-md ${darkTheme ? 'text-white' : 'text-white'}`}>{t('servicesHeroDescription')}</p>
                </div>
            </section>

            {/* Our Services Section */}
            <section className={`w-full py-16 flex flex-col items-center ${darkTheme ? 'bg-[#18181c]' : 'bg-[#f3e8ff]'}`} data-aos="fade-up">
                <h2 className={`text-3xl md:text-4xl font-extrabold mb-12 tracking-wide ${darkTheme ? 'text-white' : 'text-[#232136]'}`}>{t('ourServicesTitle')}</h2>
                <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
                    {/* Card 1 */}
                    <div className="rounded-3xl p-8 bg-gradient-to-br from-[#2d1b3c] to-[#18181c] text-white shadow-2xl flex flex-col min-h-[220px] relative overflow-hidden">
                        <span className="text-[7rem] font-extrabold text-[#a259c6] opacity-20 absolute left-0 top-0 leading-none z-0 select-none" style={{ lineHeight: '0.9', letterSpacing: '-0.1em' }}>01</span>
                        <div className="relative z-10 mt-8">
                            <h3 className="text-2xl font-bold mb-2">{t('seoCardTitle')}</h3>
                            <p className="text-base text-gray-200">{t('seoCardDesc')}</p>
                        </div>
                    </div>
                    {/* Card 2 */}
                    <div className="rounded-3xl p-8 bg-gradient-to-br from-[#7c5dc7] to-[#232136] text-white shadow-2xl flex flex-col min-h-[220px] relative overflow-hidden">
                        <span className="text-[7rem] font-extrabold text-[#fff] opacity-20 absolute left-0 top-0 leading-none z-0 select-none" style={{ lineHeight: '0.9', letterSpacing: '-0.1em' }}>02</span>
                        <div className="relative z-10 mt-8">
                            <h3 className="text-2xl font-bold mb-2">{t('smmCardTitle')}</h3>
                            <p className="text-base text-gray-200">{t('smmCardDesc')}</p>
                        </div>
                    </div>
                    {/* Card 3 */}
                    <div className="rounded-3xl p-8 bg-gradient-to-br from-[#7c5dc7] to-[#232136] text-white shadow-2xl flex flex-col min-h-[220px] relative overflow-hidden">
                        <span className="text-[7rem] font-extrabold text-[#fff] opacity-20 absolute left-0 top-0 leading-none z-0 select-none" style={{ lineHeight: '0.9', letterSpacing: '-0.1em' }}>03</span>
                        <div className="relative z-10 mt-8">
                            <h3 className="text-2xl font-bold mb-2">{t('ppcCardTitle')}</h3>
                            <p className="text-base text-gray-200">{t('ppcCardDesc')}</p>
                        </div>
                    </div>
                    {/* Card 4 */}
                    <div className="rounded-3xl p-8 bg-gradient-to-br from-[#2d1b3c] to-[#18181c] text-white shadow-2xl flex flex-col min-h-[220px] relative overflow-hidden">
                        <span className="text-[7rem] font-extrabold text-[#a259c6] opacity-20 absolute left-0 top-0 leading-none z-0 select-none" style={{ lineHeight: '0.9', letterSpacing: '-0.1em' }}>04</span>
                        <div className="relative z-10 mt-8">
                            <h3 className="text-2xl font-bold mb-2">{t('contentCardTitle')}</h3>
                            <p className="text-base text-white">{t('contentCardDesc')}</p>
                        </div>
                    </div>
                    {/* Card 5 */}
                    <div className="rounded-3xl p-8 bg-gradient-to-br from-[#2d1b3c] to-[#18181c] text-white shadow-2xl flex flex-col min-h-[220px] relative overflow-hidden">
                        <span className="text-[7rem] font-extrabold text-[#a259c6] opacity-20 absolute left-0 top-0 leading-none z-0 select-none" style={{ lineHeight: '0.9', letterSpacing: '-0.1em' }}>05</span>
                        <div className="relative z-10 mt-8">
                            <h3 className="text-2xl font-bold mb-2">{t('emailCardTitle')}</h3>
                            <p className="text-base text-white">{t('emailCardDesc')}</p>
                        </div>
                    </div>
                    {/* Card 6 */}
                    <div className="rounded-3xl p-8 bg-gradient-to-br from-[#7c5dc7] to-[#232136] text-white shadow-2xl flex flex-col min-h-[220px] relative overflow-hidden">
                        <span className="text-[7rem] font-extrabold text-[#fff] opacity-20 absolute left-0 top-0 leading-none z-0 select-none" style={{ lineHeight: '0.9', letterSpacing: '-0.1em' }}>06</span>
                        <div className="relative z-10 mt-8">
                            <h3 className="text-2xl font-bold mb-2">{t('webCardTitle')}</h3>
                            <p className="text-base text-gray-200">{t('webCardDesc')}</p>
                        </div>
                    </div>
                </div>
            </section>
            {/* How We Work Section */}
            <section className={`w-full py-16 flex text-justify flex-col items-center ${darkTheme ? 'bg-[#232136]' : 'bg-[#c7a6fa]'}`} data-aos="fade-right">
                <h2 className={`text-3xl md:text-4xl font-extrabold mb-12 tracking-wide ${darkTheme ? 'text-white' : 'text-[#232136]'}`}>{t('howWeWork')}</h2>
                <div className="w-full max-w-3xl mx-auto flex flex-col gap-0 relative">
                    {/* Timeline Dots */}
                    <div className="absolute left-1/2 -translate-x-1/2 h-full w-2 flex flex-col items-center z-0">
                        <div className="h-8 w-2"></div>
                        <div className="flex-1 w-1 bg-gradient-to-b from-[#a259c6] to-[#232136] rounded-full"></div>
                        <div className="h-8 w-2"></div>
                    </div>
                    {/* Steps */}
                    {/* Step 1 */}
                    <div className="flex md:flex-row flex-col items-center mb-8 relative z-10">
                        <div className="md:w-1/2 w-full flex justify-end md:pr-8 order-2 md:order-1">
                            <div className="bg-[#a259c6] text-white rounded-2xl shadow-lg px-8 py-6 max-w-md w-full flex flex-col items-end">
                                <div className="flex items-center mb-2">
                                    <span className="text-2xl font-bold mr-2">{t('step01')}</span>
                                    <span className="bg-white text-[#a259c6] rounded-full p-2 ml-2"><svg width="24" height="24" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" stroke="#fff" strokeWidth="2" /></svg></span>
                                </div>
                                <div className="text-right">
                                    <div className="font-bold text-lg mb-1">{t('discoveryTitle')}</div>
                                    <div className="text-sm">{t('discoveryDesc')}</div>
                                </div>
                            </div>
                        </div>
                        <div className="md:w-1/2 w-full flex justify-center md:justify-start order-1 md:order-2"></div>
                    </div>
                    {/* Step 2 */}
                    <div className="flex md:flex-row flex-col items-center mb-8 relative z-10">
                        <div className="md:w-1/2 w-full flex justify-end md:pr-8 order-2 md:order-1"></div>
                        <div className="md:w-1/2 w-full flex justify-start md:pl-8 order-1 md:order-2">
                            <div className="bg-[#232136] text-white rounded-2xl shadow-lg px-8 py-6 max-w-md w-full flex flex-col items-start border border-[#a259c6] md:ml-auto md:mr-0 ml-0 mr-auto">
                                <div className="flex items-center mb-2">
                                    <span className="text-2xl font-bold mr-2">{t('step02')}</span>
                                    <span className="bg-[#a259c6] text-white rounded-full p-2 ml-2"><svg width="24" height="24" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="#a259c6" /></svg></span>
                                </div>
                                <div>
                                    <div className="font-bold text-lg mb-1">{t('strategyTitle')}</div>
                                    <div className="text-sm">{t('strategyDesc')}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Step 3 */}
                    <div className="flex md:flex-row flex-col items-center mb-8 relative z-10">
                        <div className="md:w-1/2 w-full flex justify-end md:pr-8 order-2 md:order-1">
                            <div className="bg-[#7c5dc7] text-white rounded-2xl shadow-lg px-8 py-6 max-w-md w-full flex flex-col items-end">
                                <div className="flex items-center mb-2">
                                    <span className="text-2xl font-bold mr-2">{t('step03')}</span>
                                    <span className="bg-white text-[#7c5dc7] rounded-full p-2 ml-2"><svg width="24" height="24" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" stroke="#fff" strokeWidth="2" /></svg></span>
                                </div>
                                <div className="text-right">
                                    <div className="font-bold text-lg mb-1">{t('executionTitle')}</div>
                                    <div className="text-sm">{t('executionDesc')}</div>
                                </div>
                            </div>
                        </div>
                        <div className="md:w-1/2 w-full flex justify-center md:justify-start order-1 md:order-2"></div>
                    </div>
                    {/* Step 4 */}
                    <div className="flex md:flex-row flex-col items-center mb-8 relative z-10">
                        <div className="md:w-1/2 w-full flex justify-end md:pr-8 order-2 md:order-1"></div>
                        <div className="md:w-1/2 w-full flex justify-start md:pl-8 order-1 md:order-2">
                            <div className="bg-[#232136] text-white rounded-2xl shadow-lg px-8 py-6 max-w-md w-full flex flex-col items-start border border-[#a259c6] md:ml-auto md:mr-0 ml-0 mr-auto">
                                <div className="flex items-center mb-2">
                                    <span className="text-2xl font-bold mr-2">{t('step04')}</span>
                                    <span className="bg-[#a259c6] text-white rounded-full p-2 ml-2"><svg width="24" height="24" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="#a259c6" /></svg></span>
                                </div>
                                <div>
                                    <div className="font-bold text-lg mb-1">{t('reportingTitle')}</div>
                                    <div className="text-sm">{t('reportingDesc')}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Industries We Serve Section (Home1 color theme) */}
            <section className={`w-full py-16 flex flex-col items-center ${darkTheme ? 'bg-black' : 'bg-gradient-to-br from-[#f5f3ff] via-[#f3e8ff] to-[#f8fafc]'}`} data-aos="fade-up">
                <h2 className={`text-3xl md:text-4xl font-extrabold mb-4 tracking-wide text-center ${darkTheme ? 'text-white' : 'text-[#7c5dc7]'}`}>{t('industriesWeServe')}</h2>
                <p className="text-lg text-[#232136] mb-10 text-center max-w-2xl">{t('industriesDescription')}</p>
                <div className="w-full max-w-6xl grid text-justify grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-4">
                    {/* Card 1 */}
                    <div className="rounded-xl shadow-lg bg-white flex flex-col min-h-[220px] overflow-hidden">
                        <div className="bg-[#a259c6] px-6 py-4">
                            <span className="text-2xl font-bold text-white">01</span>
                        </div>
                        <div className="p-6 flex-1 flex flex-col">
                            <h3 className="text-lg font-bold text-[#a259c6] mb-2">{t('healthcareTitle')}</h3>
                            <p className="text-[#232136] text-sm">{t('healthcareDesc')}</p>
                        </div>
                    </div>
                    {/* Card 2 */}
                    <div className="rounded-xl shadow-lg bg-white flex flex-col min-h-[220px] overflow-hidden">
                        <div className="bg-[#7c5dc7] px-6 py-4">
                            <span className="text-2xl font-bold text-white">02</span>
                        </div>
                        <div className="p-6 flex-1 flex flex-col">
                            <h3 className="text-lg font-bold text-[#7c5dc7] mb-2">{t('ecommerceTitle')}</h3>
                            <p className="text-[#232136] text-sm">{t('ecommerceDesc')}</p>
                        </div>
                    </div>
                    {/* Card 3 */}
                    <div className="rounded-xl shadow-lg bg-white flex flex-col min-h-[220px] overflow-hidden">
                        <div className="bg-[#a259c6] px-6 py-4">
                            <span className="text-2xl font-bold text-white">03</span>
                        </div>
                        <div className="p-6 flex-1 flex flex-col">
                            <h3 className="text-lg font-bold text-[#a259c6] mb-2">{t('educationTitle')}</h3>
                            <p className="text-[#232136] text-sm">{t('educationDesc')}</p>
                        </div>
                    </div>
                    {/* Card 4 */}
                    <div className="rounded-xl shadow-lg bg-white flex flex-col min-h-[220px] overflow-hidden">
                        <div className="bg-[#7c5dc7] px-6 py-4">
                            <span className="text-2xl font-bold text-white">04</span>
                        </div>
                        <div className="p-6 flex-1 flex flex-col">
                            <h3 className="text-lg font-bold text-[#7c5dc7] mb-2">{t('realEstateTitle')}</h3>
                            <p className="text-[#232136] text-sm">{t('realEstateDesc')}</p>
                        </div>
                    </div>
                </div>
            </section>
            {/* Awards & Recognitions Section */}
            <section className={`w-full py-16 flex flex-col items-center ${darkTheme ? 'bg-[#232136]' : 'bg-[#c7a6fa]'}`} data-aos="fade-left">
                <div className="w-full max-w-6xl flex flex-col md:flex-row items-center gap-12 px-4">
                    {/* Left: Info */}
                    <div className="md:w-1/2 w-full flex flex-col items-start">
                        <h2 className={`text-3xl md:text-4xl font-extrabold mb-4 tracking-wide ${darkTheme ? 'text-white' : 'text-[#000]'}`}>{t('awardsRecognitions')}</h2>
                        <p className="text-lg text-justify text-[#232136] mb-6">{t('awardsDescription')}</p>
                        <ul className="mb-6 space-y-3">
                            <li className="flex items-center"><span className="inline-block w-3 h-3 rounded-full bg-[#a259c6] mr-3"></span><span className="font-semibold text-[#232136]">{t('googlePartner')}</span></li>
                            <li className="flex items-center"><span className="inline-block w-3 h-3 rounded-full bg-[#7c5dc7] mr-3"></span><span className="font-semibold text-[#232136]">{t('clutchTop')}</span></li>
                            <li className="flex items-center"><span className="inline-block w-3 h-3 rounded-full bg-[#a259c6] mr-3"></span><span className="font-semibold text-[#232136]">{t('metaPartner')}</span></li>
                            <li className="flex items-center"><span className="inline-block w-3 h-3 rounded-full bg-[#7c5dc7] mr-3"></span><span className="font-semibold text-[#232136]">{t('featuredIn')}</span></li>
                        </ul>
                        <div className="text-sm text-gray-500">{t('buildingTrust')}</div>
                    </div>
                    {/* Right: Image */}
                    <div className="md:w-1/2 w-full flex justify-center">
                        <img src={awardsImg} alt="Awards & Recognitions" className="max-w-xs w-full rounded-2xl shadow-xl border border-[#f3e8ff] bg-[#f8fafc]" />
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className={`w-full py-16 flex flex-col items-center ${darkTheme ? 'bg-black' : 'bg-gradient-to-br from-[#f5f3ff] via-[#f3e8ff] to-[#f8fafc]'}`} data-aos="fade-up">
                <h2 className={`text-4xl md:text-5xl font-extrabold text-center mb-4 ${darkTheme ? 'text-white' : 'text-[#7c5dc7]'}`}>{t('readyToGrow')}</h2>
                <p className="text-lg text-[#232136] mb-8 text-center max-w-2xl">{t('ctaServicesDescription')}</p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                    <button className="bg-[#7c5dc7] hover:bg-[#a259c6] text-white font-semibold px-10 py-3 rounded-xl shadow-lg transition-all text-lg">{t('getStartedToday')}</button>
                    <button className="border-2 border-[#7c5dc7] text-[#7c5dc7] font-semibold px-10 py-3 rounded-xl bg-white hover:bg-[#f5fafd] transition-all text-lg">{t('learnMore')}</button>
                </div>
            </section>
            <Footer darkTheme={darkTheme} />
        </>
    );
}
