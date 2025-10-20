
import React from 'react';

const Hero: React.FC = () => {
    return (
        <section className="relative h-screen flex items-center justify-center text-white text-center pt-20">
            <div className="absolute inset-0 bg-black/50 z-10"></div>
            <img 
                src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1600&q=80" 
                alt="歯科医師による治療風景" 
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
            />
            <div className="relative z-20 p-4">
                <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
                    最高の笑顔を、<br className="sm:hidden" />最新の技術で。
                </h1>
                <p className="text-lg md:text-2xl max-w-2xl mx-auto" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>
                    SmileSync歯科は、あなたとご家族のお口の健康を生涯にわたってサポートします。
                </p>
            </div>
        </section>
    );
};

export default Hero;
