import React from 'react';
import type { Doctor } from '../types';

const doctorData: Doctor = {
    name: "山田 太郎",
    title: "院長 / 歯学博士",
    imageUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&q=80",
    bio: [
        "2005年 東京歯科大学 卒業",
        "2007年 東京大学医学部付属病院 研修修了",
        "2012年 都内大手歯科クリニック 勤務",
        "2018年 SmileSync歯科 開業",
    ],
    comment: "地域の皆様のお口の健康を守るため、日々最新の知識と技術の研鑽に励んでいます。小さなお子様からご年配の方まで、どんな些細なことでもお気軽にご相談ください。患者様一人ひとりに寄り添った、丁寧でわかりやすい説明を心がけています。"
};

const DoctorProfile: React.FC = () => {
    return (
        <section id="doctor" className="py-20 bg-gray-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#3A7BD5]">医師紹介</h2>
                    <p className="mt-4 text-lg text-gray-600">安心して治療を受けていただくために</p>
                </div>
                <div className="bg-white p-8 rounded-lg shadow-xl max-w-4xl mx-auto">
                    <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                        <div className="flex-shrink-0">
                            <img 
                                src={doctorData.imageUrl} 
                                alt={doctorData.name}
                                className="w-48 h-48 md:w-60 md:h-60 rounded-full object-cover shadow-lg border-4 border-white"
                                loading="lazy"
                            />
                        </div>
                        <div className="text-center md:text-left">
                            <h3 className="text-2xl font-bold text-gray-800">{doctorData.name}</h3>
                            <p className="text-lg text-[#3A7BD5] font-semibold mb-4">{doctorData.title}</p>
                            <ul className="space-y-1 text-gray-600 mb-4">
                                {doctorData.bio.map((item) => <li key={item}>{item}</li>)}
                            </ul>
                        </div>
                    </div>
                    <div className="mt-8 pt-8 border-t border-gray-200">
                        <p className="text-gray-700 leading-relaxed text-center md:text-left">{doctorData.comment}</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DoctorProfile;