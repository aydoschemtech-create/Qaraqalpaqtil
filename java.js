import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, BookOpen, MessageCircle, Link, Layers, Anchor, Play, Star } from 'lucide-react';

const Presentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 0,
      type: 'intro',
      title: 'Baǵınıńqılı baylanıs túrleri',
      subtitle: 'Qaraqalpaq tili grammatikası',
      color: 'from-blue-600 to-indigo-700',
      icon: <BookOpen size={64} className="text-white" />
    },
    {
      id: 1,
      type: 'rule',
      number: '1',
      title: 'Kelisiw',
      description: 'Sózlerdiń bette-sanda kelisip baylanısıwı, yaǵnıy, baslawısh qaysı bette, qaysı sanda bolsa, bayanlawısh ta sol bette, sol sanda keledi.',
      examples: [
        'Bizler qalada jasaymız.',
        'Ol mektepte muǵallim bolıp isleydi.'
      ],
      color: 'bg-blue-100 border-blue-500 text-blue-800',
      accent: 'bg-blue-600',
      icon: <Link size={40} className="text-blue-600" />
    },
    {
      id: 2,
      type: 'rule',
      number: '2',
      title: 'Basqarıw',
      description: 'Sózlerdiń seplik (barıs, tabıs, shıǵıs, orın) qosımtalı hám tirkewishli baylanısıwı.',
      examples: [
        'Telefon arqalı sóylesiw',
        'Kósheni aralaw',
        'Internetten paydalanıw'
      ],
      color: 'bg-emerald-100 border-emerald-500 text-emerald-800',
      accent: 'bg-emerald-600',
      icon: <Anchor size={40} className="text-emerald-600" />
    },
    {
      id: 3,
      type: 'rule',
      number: '3',
      title: 'Jupkerlesiw',
      description: 'Sózlerdiń heshqanday qosımtalarsız hám kómekshi sózlersiz orın tártibi arqalı baylanısıwı.',
      examples: [
        'Kóp balalı ana',
        'Bes-altı kitap',
        'Tez sóylew',
        'Quwırılǵan balıq'
      ],
      color: 'bg-amber-100 border-amber-500 text-amber-800',
      accent: 'bg-amber-600',
      icon: <Layers size={40} className="text-amber-600" />
    },
    {
      id: 4,
      type: 'rule',
      number: '4',
      title: 'Úylesiw (Izafet)',
      description: 'Sózlerdiń iyelik sepligi hám tartım jalǵawı arqalı baylanısıwı.',
      examples: [
        'Anamnıń súwreti',
        'Mekteptiń baǵı',
        'Terek japıraǵı',
        'Stol tuyaǵı'
      ],
      color: 'bg-purple-100 border-purple-500 text-purple-800',
      accent: 'bg-purple-600',
      icon: <MessageCircle size={40} className="text-purple-600" />
    },
    {
      id: 5,
      type: 'summary',
      title: 'Juwmaqlaw',
      content: [
        { title: 'Kelisiw', text: 'Bet-sanda sáykeslik' },
        { title: 'Basqarıw', text: 'Seplik hám tirkewish' },
        { title: 'Jupkerlesiw', text: 'Tek orın tártibi' },
        { title: 'Úylesiw', text: 'Iyelik + Tartım' }
      ],
      color: 'from-slate-700 to-slate-900',
      icon: <Star size={64} className="text-yellow-400" />
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const currentData = slides[currentSlide];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-sans select-none overflow-hidden">
      {/* Main Card Container */}
      <div className="w-full max-w-5xl aspect-video bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col relative transition-all duration-500">
        
        {/* Progress Bar */}
        <div className="w-full h-2 bg-gray-200">
          <div 
            className="h-full bg-indigo-600 transition-all duration-500 ease-out"
            style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
          />
        </div>

        {/* Content Area */}
        <div className="flex-1 relative">
          
          {/* INTRO SLIDE */}
          {currentData.type === 'intro' && (
            <div className={`w-full h-full bg-gradient-to-br ${currentData.color} flex flex-col items-center justify-center text-white p-12 text-center animate-fadeIn`}>
              <div className="mb-8 p-6 bg-white/20 rounded-full backdrop-blur-sm animate-bounce">
                {currentData.icon}
              </div>
              <h1 className="text-6xl font-extrabold mb-4 tracking-tight drop-shadow-md">
                {currentData.title}
              </h1>
              <p className="text-2xl font-light opacity-90 max-w-2xl mx-auto border-t border-white/30 pt-4 mt-4">
                {currentData.subtitle}
              </p>
              <button 
                onClick={nextSlide}
                className="mt-12 px-8 py-3 bg-white text-indigo-700 rounded-full font-bold text-lg hover:bg-indigo-50 transition-colors shadow-lg flex items-center gap-2"
              >
                Baslaw <ArrowRight size={20} />
              </button>
            </div>
          )}

          {/* RULE SLIDES */}
          {currentData.type === 'rule' && (
            <div className="w-full h-full flex flex-col md:flex-row p-8 md:p-12 gap-8 items-center bg-slate-50">
              
              {/* Left Side: Title & Definition */}
              <div className="md:w-1/2 flex flex-col justify-center h-full space-y-6 z-10">
                <div className="flex items-center gap-4 mb-2">
                  <div className={`flex items-center justify-center w-16 h-16 rounded-2xl ${currentData.accent} text-white font-bold text-3xl shadow-lg`}>
                    {currentData.number}
                  </div>
                  <h2 className="text-5xl font-bold text-slate-800">{currentData.title}</h2>
                </div>
                
                <div className={`p-6 rounded-2xl border-l-8 ${currentData.color} shadow-sm bg-white`}>
                  <p className="text-2xl leading-relaxed text-slate-700 font-medium">
                    {currentData.description}
                  </p>
                </div>
              </div>

              {/* Right Side: Examples */}
              <div className="md:w-1/2 h-full flex flex-col justify-center">
                <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 relative overflow-hidden group">
                  <div className={`absolute top-0 right-0 w-32 h-32 ${currentData.accent} opacity-10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110 duration-500`}></div>
                  
                  <h3 className="text-xl font-bold text-slate-400 uppercase tracking-wider mb-6 flex items-center gap-2">
                    {currentData.icon} Misallar
                  </h3>
                  
                  <ul className="space-y-4">
                    {currentData.examples.map((ex, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-2xl text-slate-800">
                        <span className={`mt-2 w-2 h-2 rounded-full ${currentData.accent} flex-shrink-0`} />
                        <span className="italic font-serif">"{ex}"</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* SUMMARY SLIDE */}
          {currentData.type === 'summary' && (
            <div className={`w-full h-full bg-gradient-to-br ${currentData.color} flex flex-col items-center justify-center p-12 text-white`}>
              <h2 className="text-5xl font-bold mb-12 flex items-center gap-4">
                {currentData.icon} {currentData.title}
              </h2>
              
              <div className="grid grid-cols-2 gap-6 w-full max-w-4xl">
                {currentData.content.map((item, idx) => (
                  <div key={idx} className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-all cursor-default">
                    <h3 className="text-2xl font-bold text-yellow-300 mb-2">{item.title}</h3>
                    <p className="text-xl text-white/90">{item.text}</p>
                  </div>
                ))}
              </div>

              <div className="mt-12 text-center text-white/60 text-sm">
                6-klass "Ana tili" sabaqlıǵı tiykarında tayarlandı.
              </div>
            </div>
          )}
        </div>

        {/* Navigation Controls */}
        <div className="absolute bottom-6 right-6 flex gap-4 z-50">
          <button 
            onClick={prevSlide}
            className="p-4 rounded-full bg-white text-slate-800 shadow-lg hover:bg-gray-100 hover:scale-105 transition-all disabled:opacity-50"
            disabled={currentSlide === 0}
          >
            <ArrowLeft size={24} />
          </button>
          
          <span className="flex items-center justify-center bg-slate-800 text-white px-4 rounded-full font-bold shadow-lg">
            {currentSlide + 1} / {slides.length}
          </span>

          <button 
            onClick={nextSlide}
            className="p-4 rounded-full bg-indigo-600 text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:scale-105 transition-all"
          >
            {currentSlide === slides.length - 1 ? <Layers size={24} /> : <ArrowRight size={24} />}
          </button>
        </div>

      </div>
      
      {/* Background decoration */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 bg-grid-slate-200/[0.04]" />
    </div>
  );
};

export default Presentation;

        
