import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Hero = () => {
    return (
        <section className="relative h-[600px] overflow-hidden group">
            <div className="absolute inset-0 bg-hero-gradient opacity-90 transition-opacity duration-700 group-hover:opacity-100"></div>
            <div className="absolute inset-0 bg-black/40"></div>

            {/* Background patterns or abstract shapes could go here */}

            <div className="container mx-auto px-4 h-full flex items-center relative z-10">
                <div className="max-w-3xl">
                    <div className="flex items-center space-x-2 mb-6">
                        <span className="bg-secondary px-3 py-1 text-xs font-bold text-white uppercase tracking-widest rounded-sm">Featured Story</span>
                        <span className="text-secondary-light text-xs font-bold uppercase tracking-widest">• 5 Min Read</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-8 leading-tight drop-shadow-lg">
                        Navigating the Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary-light to-blue-400">Digital Economy</span> in Somalia
                    </h1>

                    <p className="text-xl text-gray-200 mb-10 leading-relaxed max-w-2xl font-light">
                        An in-depth analysis of how technological advancements are reshaping the economic landscape of the country and creating new opportunities for growth.
                    </p>

                    <div className="flex space-x-4">
                        <Link href="/article/digital-economy-somalia" className="bg-white text-primary font-bold px-8 py-4 rounded-md hover:bg-secondary-light hover:text-white transition-all transform hover:scale-105">
                            Read Full Story
                        </Link>
                    </div>
                </div>
            </div>

            {/* Decorative gradient overlay at bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-50 to-transparent"></div>
        </section>
    );
};

export default Hero;
