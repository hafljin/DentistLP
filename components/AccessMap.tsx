
import React from 'react';

const MapPinIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>);
const TrainIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor"><path d="M8 1a1 1 0 000 2h4a1 1 0 100-2H8z" /><path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2v2a2 2 0 002 2h8a2 2 0 002-2v-2a2 2 0 002-2V6a2 2 0 00-2-2H4zm2 6a1 1 0 100 2 1 1 0 000-2zm8-1a1 1 0 11-2 0 1 1 0 012 0z" clipRule="evenodd" /></svg>);

const AccessMap: React.FC = () => {
    return (
        <section id="access" className="py-20 bg-gray-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#3A7BD5]">アクセス</h2>
                    <p className="mt-4 text-lg text-gray-600">駅からのアクセスも便利です</p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                    <div className="w-full h-64 md:h-96 rounded-lg overflow-hidden shadow-2xl">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3240.828236113945!2d139.76493611525854!3d35.68123618019432!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188bfbd89f7f0d%3A0x3f2d856bf8f43505!2z5p2x5Lqs6aeF!5e0!3m2!1sja!2sjp!4v1628841151835!5m2!1sja!2sjp"
                            width="100%"
                            height="100%"
                            style={{ border: 0, width: '100%', height: '100%', display: 'block' }}
                            allowFullScreen={false}
                            loading="lazy"
                            title="SmileSync Dental Clinic Location"
                        ></iframe>
                    </div>
                    <div className="bg-white p-8 rounded-lg shadow-xl">
                        <h3 className="text-2xl font-bold text-gray-800 mb-6">SmileSync歯科</h3>
                        <div className="space-y-4 text-gray-700">
                            <p className="flex items-start">
                                <MapPinIcon />
                                <span>〒100-0005 東京都千代田区丸の内1丁目</span>
                            </p>
                            <p className="flex items-start">
                                <TrainIcon />
                                <span>JR「東京駅」丸の内中央口より徒歩1分</span>
                            </p>
                               <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                                   <h4 className="text-lg font-bold text-[#3A7BD5] mb-2">駐車場のご案内</h4>
                                   <ul className="list-disc list-inside text-gray-700 space-y-1">
                                       <li>医院専用駐車場：2台分（医院横）</li>
                                       <li>近隣コインパーキング：徒歩2分圏内に複数あり</li>
                                       <li>自転車・バイク駐輪スペースあり</li>
                                   </ul>
                                   <p className="mt-2 text-sm text-gray-500">※満車の場合は近隣パーキングをご利用ください。</p>
                               </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AccessMap;
