
import React from 'react';

const PhoneIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>);
const LineIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 256 256"><path fill="currentColor" d="M128 20a108 108 0 1 0 108 108A108.12 108.12 0 0 0 128 20Zm-2.88 152H108v-49.89l-11.41 12L84 121.57l35.31-36.26a4 4 0 0 1 5.38-.28l.28.28L160 120.43l-12.59 12.59l-11.39-12V172h-17.1Z"></path><path fill="currentColor" d="M80 148a4 4 0 0 0 4 4h4a4 4 0 0 0 0-8h-4a4 4 0 0 0-4 4Zm52 0a4 4 0 0 0-4-4h-4a4 4 0 0 0 0 8h4a4 4 0 0 0 4-4Z"></path></svg>);
const WebIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>);


const CTA: React.FC = () => {
    return (
        <section id="cta" className="py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#3A7BD5]">ご予約・お問い合わせ</h2>
                    <p className="mt-4 text-lg text-gray-600">ご都合の良い方法でお気軽にご連絡ください。</p>
                </div>
                <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
                    <a href="tel:03-1234-5678" className="group flex flex-col items-center justify-center bg-blue-50 text-[#3A7BD5] p-8 rounded-lg shadow-md hover:bg-[#3A7BD5] hover:text-white transition-all duration-300 transform hover:scale-105">
                        <PhoneIcon />
                        <span className="text-xl font-bold mt-4">お電話で予約</span>
                        <span className="text-2xl font-bold mt-1 text-[#F4A261] group-hover:text-white transition-colors">03-1234-5678</span>
                    </a>
                        <a href="https://lin.ee/xxxxxxx" target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center justify-center bg-green-50 text-green-600 p-8 rounded-lg shadow-md hover:bg-green-600 hover:text-white transition-all duration-300 transform hover:scale-105">
                            <LineIcon />
                            <span className="text-xl font-bold mt-4">LINEで予約</span>
                            <span className="text-sm mt-1">24時間受付中</span>
                        </a>
                        <a href="https://forms.gle/xxxxxxx" target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center justify-center bg-[#F4A261] text-white p-8 rounded-lg shadow-md hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105">
                            <WebIcon />
                            <span className="text-xl font-bold mt-4">WEBフォーム</span>
                            <span className="text-sm mt-1">24時間受付中</span>
                        </a>
                </div>
            </div>
        </section>
    );
};

export default CTA;
