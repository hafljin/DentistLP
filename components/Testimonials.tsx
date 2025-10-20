
import React, { useState, useEffect, useCallback } from 'react';
import type { Testimonial } from '../types';

const testimonialsData: Testimonial[] = [
    { quote: "先生もスタッフの方もとても親切で、安心して治療を受けることができました。院内も清潔で気持ちが良いです。", name: "佐藤 様", age: 42, treatment: "虫歯治療" },
    { quote: "子供が歯医者嫌いだったのですが、こちらに通うようになってからは嫌がらずに通ってくれます。本当に感謝しています。", name: "鈴木 様", age: 35, treatment: "小児歯科" },
    { quote: "ホワイトニングで歯が驚くほど白くなりました！笑顔に自信が持てるようになり、毎日が楽しいです。", name: "高橋 様", age: 29, treatment: "ホワイトニング" },
];

const Testimonials: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = useCallback(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonialsData.length);
    }, []);

    const prevSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonialsData.length) % testimonialsData.length);
    };

    useEffect(() => {
        const interval = setInterval(nextSlide, 5000);
        return () => clearInterval(interval);
    }, [nextSlide]);

    return (
        <section id="testimonials" className="py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#3A7BD5]">患者様の声</h2>
                    <p className="mt-4 text-lg text-gray-600">たくさんの嬉しいお言葉をいただいています</p>
                </div>
                <div className="relative max-w-3xl mx-auto h-80">
                    {testimonialsData.map((testimonial, index) => (
                        <div key={index} className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}>
                            <div className="bg-gray-100 p-8 rounded-lg shadow-lg h-full flex flex-col justify-center">
                                <p className="text-gray-800 text-lg italic mb-6 text-center">"{testimonial.quote}"</p>
                                <div className="text-right">
                                    <p className="font-bold text-gray-700">{testimonial.name} ({testimonial.age}歳)</p>
                                    <p className="text-sm text-[#3A7BD5]">治療内容: {testimonial.treatment}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex justify-center mt-8 space-x-3">
                    {testimonialsData.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`w-3 h-3 rounded-full transition-colors ${currentIndex === index ? 'bg-[#3A7BD5]' : 'bg-gray-300'}`}
                            aria-label={`Go to slide ${index + 1}`}
                        ></button>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
