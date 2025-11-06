'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Brain, GraduationCap, AlertTriangle, TrendingUp, Users, Shield, Zap, BookOpen } from 'lucide-react';

const slides = [
  {
    id: 0,
    title: "Should AI & Digital Skills Be Taught in Primary School?",
    subtitle: "An Argumentative Analysis",
    type: "title",
    icon: Brain
  },
  {
    id: 1,
    title: "The Argument FOR Early Education",
    type: "section",
    icon: GraduationCap,
    content: [
      "Preparing children for the future workforce",
      "Digital literacy as a fundamental skill",
      "Early exposure leads to better understanding",
      "Bridging the digital divide"
    ]
  },
  {
    id: 2,
    title: "Benefit #1: Future-Ready Skills",
    type: "detail",
    icon: TrendingUp,
    content: [
      "AI is transforming every industry",
      "Jobs of tomorrow require digital competency",
      "Early learning creates long-term advantage",
      "Countries investing early gain competitive edge"
    ],
    stat: "65% of today's primary students will work in jobs that don't yet exist"
  },
  {
    id: 3,
    title: "Benefit #2: Enhanced Learning",
    type: "detail",
    icon: BookOpen,
    content: [
      "AI tools can personalize education",
      "Gamification increases engagement",
      "Immediate feedback accelerates progress",
      "Develops problem-solving skills"
    ],
    stat: "Students using digital tools show 30% better retention rates"
  },
  {
    id: 4,
    title: "Benefit #3: Digital Citizenship",
    type: "detail",
    icon: Shield,
    content: [
      "Understanding online safety early",
      "Critical thinking about digital content",
      "Ethical use of technology",
      "Recognizing misinformation and bias"
    ],
    stat: "73% of children are online by age 9"
  },
  {
    id: 5,
    title: "The Argument AGAINST Early Education",
    type: "section",
    icon: AlertTriangle,
    content: [
      "Developmental appropriateness concerns",
      "Screen time and health impacts",
      "Social skills development at risk",
      "Educational inequality concerns"
    ]
  },
  {
    id: 6,
    title: "Concern #1: Developmental Impact",
    type: "detail",
    icon: Users,
    content: [
      "Young brains need physical play",
      "Abstract thinking not fully developed",
      "Risk of reduced creativity",
      "Potential attention span issues"
    ],
    stat: "WHO recommends no screen time for children under 2"
  },
  {
    id: 7,
    title: "Concern #2: Health & Well-being",
    type: "detail",
    icon: AlertTriangle,
    content: [
      "Increased screen time affects vision",
      "Sedentary behavior concerns",
      "Sleep disruption from blue light",
      "Mental health implications"
    ],
    stat: "Average child screen time increased 52% since 2020"
  },
  {
    id: 8,
    title: "Concern #3: Educational Equity",
    type: "detail",
    icon: Users,
    content: [
      "Not all schools have resources",
      "Digital divide could widen",
      "Teacher training requirements",
      "Ongoing infrastructure costs"
    ],
    stat: "35% of rural schools lack adequate internet connectivity"
  },
  {
    id: 9,
    title: "The Balanced Approach",
    type: "conclusion",
    icon: Zap,
    content: [
      "Age-appropriate curriculum design",
      "Limited, structured screen time",
      "Focus on foundational concepts, not tools",
      "Equal emphasis on traditional skills",
      "Teacher-facilitated learning",
      "Parental involvement and oversight"
    ]
  },
  {
    id: 10,
    title: "My Position: YES, But With Caution",
    type: "conclusion",
    icon: GraduationCap,
    content: [
      "✓ Start in later primary years (Grade 3-4+)",
      "✓ Limit to 20-30 minutes per day",
      "✓ Focus on concepts over software",
      "✓ Integrate with traditional subjects",
      "✓ Emphasize ethics and safety",
      "✓ Ensure equitable access for all"
    ]
  },
  {
    id: 11,
    title: "Conclusion",
    type: "conclusion",
    icon: Brain,
    content: [
      "The digital future is inevitable",
      "Early education provides advantage",
      "Must balance benefits with risks",
      "Implementation matters more than timing",
      "Success requires investment and planning"
    ],
    quote: "The question isn't whether to teach digital skills, but how to teach them responsibly."
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const slide = slides[currentSlide];
  const Icon = slide.icon;

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white">
      <div className="container mx-auto px-4 py-8 h-screen flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="text-sm opacity-75">
            AI & Digital Skills in Primary Education
          </div>
          <div className="text-sm opacity-75">
            Slide {currentSlide + 1} / {slides.length}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex items-center justify-center">
          <div className="max-w-4xl w-full">
            {slide.type === 'title' && (
              <div className="text-center space-y-8 animate-fade-in">
                <Icon className="w-24 h-24 mx-auto mb-8 text-yellow-400" />
                <h1 className="text-6xl font-bold mb-4">{slide.title}</h1>
                <p className="text-3xl text-purple-300">{slide.subtitle}</p>
              </div>
            )}

            {slide.type === 'section' && (
              <div className="space-y-8 animate-fade-in">
                <div className="flex items-center gap-4 mb-8">
                  <Icon className="w-16 h-16 text-yellow-400" />
                  <h2 className="text-5xl font-bold">{slide.title}</h2>
                </div>
                <ul className="space-y-6 text-2xl">
                  {slide.content?.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-4 animate-slide-in" style={{ animationDelay: `${idx * 0.1}s` }}>
                      <span className="text-yellow-400 text-3xl">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {slide.type === 'detail' && (
              <div className="space-y-8 animate-fade-in">
                <div className="flex items-center gap-4 mb-8">
                  <Icon className="w-14 h-14 text-yellow-400" />
                  <h2 className="text-4xl font-bold">{slide.title}</h2>
                </div>
                <ul className="space-y-5 text-xl mb-8">
                  {slide.content?.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-4 animate-slide-in" style={{ animationDelay: `${idx * 0.1}s` }}>
                      <span className="text-green-400 text-2xl">→</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {slide.stat && (
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border-l-4 border-yellow-400">
                    <p className="text-2xl font-semibold text-yellow-300">{slide.stat}</p>
                  </div>
                )}
              </div>
            )}

            {slide.type === 'conclusion' && (
              <div className="space-y-8 animate-fade-in">
                <div className="flex items-center gap-4 mb-8">
                  <Icon className="w-14 h-14 text-green-400" />
                  <h2 className="text-4xl font-bold">{slide.title}</h2>
                </div>
                <ul className="space-y-5 text-xl mb-8">
                  {slide.content?.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-4 animate-slide-in" style={{ animationDelay: `${idx * 0.1}s` }}>
                      <span className="text-green-400 text-2xl">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {slide.quote && (
                  <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm rounded-lg p-8 border-l-4 border-pink-400 mt-8">
                    <p className="text-2xl italic text-pink-200">"{slide.quote}"</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </button>

          {/* Progress dots */}
          <div className="flex gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-3 h-3 rounded-full transition-all ${
                  idx === currentSlide ? 'bg-yellow-400 w-8' : 'bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className="flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Next
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Keyboard hint */}
        <div className="text-center mt-4 text-sm opacity-50">
          Use arrow keys ← → to navigate
        </div>
      </div>

      <style jsx global>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-in {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }

        .animate-slide-in {
          animation: slide-in 0.5s ease-out backwards;
        }
      `}</style>
    </main>
  );
}
