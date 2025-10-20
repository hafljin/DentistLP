
import React from 'react';
import type { Service } from '../types';

const GeneralIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-[#3A7BD5]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>);
const PediatricIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-[#3A7BD5]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>);
const WhiteningIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-[#3A7BD5]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l-3 3m5.657 5.657l-3-3M4.343 15.657l3-3m5.657-5.657l3 3M12 18a6 6 0 100-12 6 6 0 000 12z" /></svg>);
const OrthoIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-[#3A7BD5]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M2.5 11.5C2.5 7.35786 5.85786 4 10 4V4C14.1421 4 17.5 7.35786 17.5 11.5V11.5H2.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path><path d="M6 11.5V14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path><path d="M10 11.5V14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path><path d="M14 11.5V14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path><path d="M2.5 11.5H17.5V18.5C17.5 20.1569 16.1569 21.5 14.5 21.5H5.5C3.84315 21.5 2.5 20.1569 2.5 18.5V11.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"></path></svg>);

const servicesData: Service[] = [
    { icon: <GeneralIcon />, title: "一般歯科", description: "虫歯や歯周病の治療、予防歯科など、お口のトラブル全般に対応します。最新の設備で痛みの少ない治療を心がけています。" },
    { icon: <PediatricIcon />, title: "小児歯科", description: "お子様が歯医者を嫌いにならないよう、優しく丁寧に治療を進めます。フッ素塗布やシーラントで虫歯を予防します。" },
    { icon: <WhiteningIcon />, title: "ホワイトニング", description: "専門の機材を使用したオフィスホワイトニングと、ご自宅で手軽にできるホームホワイトニングをご用意しています。" },
    { icon: <OrthoIcon />, title: "矯正歯科", description: "目立たないマウスピース矯正から本格的なワイヤー矯正まで、患者様のご希望に合わせた最適な治療法をご提案します。" },
];

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => (
    <div className="bg-white p-6 rounded-lg shadow-lg text-center transform hover:-translate-y-2 transition-transform duration-300">
        <div className="flex justify-center mb-4">{service.icon}</div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">{service.title}</h3>
        <p className="text-gray-600 text-left">{service.description}</p>
    </div>
);

const Services: React.FC = () => {
    return (
        <section id="services" className="py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#3A7BD5]">診療案内</h2>
                    <p className="mt-4 text-lg text-gray-600">お口の様々なお悩みに対応いたします</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {servicesData.map((service, index) => (
                        <ServiceCard key={index} service={service} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
