import React, { useState, useEffect } from 'react';
import { Award, Users, Target, BookOpen, ChevronRight, Star, Shield, TrendingUp, Sparkles } from 'lucide-react';

export default function SSBCoachingHome() {
  const [isVisible, setIsVisible] = useState(false);
  const [mentorScroll, setMentorScroll] = useState(0);
  const [successScroll, setSuccessScroll] = useState(0);
  const [currentBgImage, setCurrentBgImage] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const backgroundImages = [
    '/images/class.png',
    '/images/IMA-SSB-Interview.jpg',
    'images/ota-lady-officers-group-pic.jpg',
    '/images/ima.webp'
  ];

  useEffect(() => {
    setIsVisible(true);
    
    // Check if mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    // Hero background slider
    const bgInterval = setInterval(() => {
      setCurrentBgImage((prev) => (prev + 1) % backgroundImages.length);
    }, 4000);

    // Auto-scroll success stories (both mobile and desktop)
    const successInterval = setInterval(() => {
      const successContainer = document.getElementById('success-scroll');
      if (successContainer) {
        const scrollAmount = successContainer.scrollLeft + 120;
        if (scrollAmount >= successContainer.scrollWidth - successContainer.clientWidth) {
          successContainer.scrollLeft = 0;
        } else {
          successContainer.scrollLeft = scrollAmount;
        }
      }
    }, 3000);

    // Auto-scroll mentors on mobile only
    let mentorInterval;
    if (window.innerWidth < 768) {
      mentorInterval = setInterval(() => {
        const mentorContainer = document.getElementById('mentor-scroll');
        if (mentorContainer) {
          const scrollAmount = mentorContainer.scrollLeft + 160;
          if (scrollAmount >= mentorContainer.scrollWidth - mentorContainer.clientWidth) {
            mentorContainer.scrollLeft = 0;
          } else {
            mentorContainer.scrollLeft = scrollAmount;
          }
        }
      }, 3500);
    }

    return () => {
      clearInterval(bgInterval);
      clearInterval(successInterval);
      if (mentorInterval) clearInterval(mentorInterval);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  const achievements = [
    { number: "50+", label: "Candidates Recommended" },
    { number: "85%", label: "Success Rate" },
    { number: "2+", label: "Years Experience" },
    { number: "10+", label: "Expert Mentors" }
  ];

  const mentors = [
    { name: "Col. Rajesh Kumar", role: "Ex-Army Officer", specialty: "Interview & Psychology", initials: "RK", image: "/images/facility-image.jpg" },
    { name: "Sqn Ldr. Priya Singh", role: "Ex-IAF Officer", specialty: "GTO & Leadership", initials: "PS", image: "/images/hero-image.jpg" },
    { name: "Lt. Cdr. Amit Sharma", role: "Ex-Navy Officer", specialty: "Communication Skills", initials: "AS", image: "/images/images.jpeg" },
    { name: "Maj. Vikram Rao", role: "Ex-Army Officer", specialty: "Personality Development", initials: "VR", image: "/images/logo.png" },
    { name: "Flt. Lt. Neha Gupta", role: "Ex-IAF Officer", specialty: "Current Affairs", initials: "NG", image: "/images/facility-image.jpg" }
  ];

  const successStories = [
    { name: "Rishu Pandey", academy: "OTA Gaya", initials: "RP", image: "public/images/rishupandey.png" },
    { name: "Priya Mehta", academy: "AFCAT 2023", initials: "PM", image: "/images/facility-image.jpg" },
    { name: "Arjun Singh", academy: "CDS IMA", initials: "AS", image: "/images/images.jpeg" },
    { name: "Sneha Patel", academy: "TES 45", initials: "SP", image: "/images/logo.png" },
    { name: "Karan Bajaj", academy: "NDA 149", initials: "KB", image: "/images/facility-image.jpg" },
    { name: "Ananya Roy", academy: "AFCAT 2024", initials: "AR", image: "/images/hero-image.jpg" }
  ];

  const handleMentorScroll = (e) => {
    setMentorScroll(e.target.scrollLeft);
  };

  const handleSuccessScroll = (e) => {
    setSuccessScroll(e.target.scrollLeft);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden h-[450px] md:h-[600px]">
        {/* Background Images with Slider */}
        {backgroundImages.map((img, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              idx === currentBgImage ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              backgroundImage: `url(${img})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <div className="absolute inset-0 bg-black/60"></div>
          </div>
        ))}
        
        <div className={`relative z-10 px-6 py-12 md:py-16 h-full flex items-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-4xl mx-auto text-center text-white w-full">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
              <Star className="w-3 h-3 md:w-4 md:h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-xs md:text-sm font-medium">India's Trusted SSB Coaching</span>
            </div>
            
            {isMobile ? (
              // Mobile Version
              <>
                <h1 className="text-3xl font-bold mb-3 leading-tight">
                  Your Gateway to<br />
                  <span className="text-yellow-400">Defense Services</span>
                </h1>
                
                <p className="text-base text-blue-100 mb-6 px-2">
                  We shape officers with the right attitude, knowledge, and confidence to serve the nation.
                </p>
              </>
            ) : (
              // Desktop Version
              <>
                <h1 className="text-5xl font-bold mb-4 leading-tight">
                  Your Gateway to<br />
                  <span className="text-yellow-400">Defense Services</span>
                </h1>
                
                <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                  We don't just train candidates. We shape officers with the right attitude, knowledge, and confidence to serve the nation.
                </p>
              </>
            )}

            {/* Slider Dots */}
            <div className="flex gap-2 justify-center">
              {backgroundImages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentBgImage(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === currentBgImage 
                      ? 'bg-yellow-400 w-6 md:w-8' 
                      : 'bg-white/50 w-2'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Achievements Counter */}
      <div className="px-4 md:px-6 py-8 md:py-12 bg-white shadow-lg -mt-6 md:-mt-8 mx-4 md:mx-8 rounded-2xl relative z-10">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {achievements.map((item, idx) => (
            <div key={idx} className="text-center">
              <div className={`${isMobile ? 'text-2xl' : 'text-4xl'} font-bold text-blue-900 mb-1 md:mb-2`}>{item.number}</div>
              <div className="text-xs md:text-base text-gray-600">{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Who We Are */}
      <section className="px-4 md:px-6 py-12 md:py-16 max-w-full mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <h2 className={`${isMobile ? 'text-2xl' : 'text-4xl'} font-bold text-gray-900 mb-3 md:mb-4`}>Who We Are</h2>
          <div className="w-16 md:w-20 h-1 bg-blue-600 mx-auto mb-4 md:mb-6"></div>
        </div>
        
        <div className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-none md:rounded-3xl p-6 md:p-16 max-w-7xl mx-auto">
          {isMobile ? (
            // Mobile Version - More concise
            <>
              <p className="text-base text-gray-700 leading-relaxed mb-4">
                We are <strong>ex-defense officers</strong> who've cleared SSB and served the nation. We understand the selection process inside out because we've lived it.
              </p>
              <p className="text-base text-gray-700 leading-relaxed mb-4">
                Our mission: <strong>bridge the gap between aspirants and their dream of wearing the uniform</strong>. No shortcuts—just genuine personality development.
              </p>
              <p className="text-base text-gray-700 leading-relaxed">
                <strong>500+ candidates</strong> recommended across NDA, CDS, AFCAT, and TES. Our success lies in personalized approach and commitment.
              </p>
            </>
          ) : (
            // Desktop Version - Full width expanded content
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div className="space-y-6">
                <p className="text-xl text-gray-700 leading-relaxed">
                  We are a team of <strong>ex-defense officers</strong> who have successfully cleared SSB and served the nation. We understand the selection process inside out because we've lived it.
                </p>
                <p className="text-xl text-gray-700 leading-relaxed">
                  Our academy was founded with one mission: <strong>to bridge the gap between aspirants and their dream of wearing the uniform</strong>. We don't believe in shortcuts or tricks—we focus on genuine personality development and OLQ enhancement.
                </p>
              </div>
              <div className="bg-white/70 backdrop-blur rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">Our Impact</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">500+</div>
                    <p className="text-gray-700"><strong>Candidates Recommended</strong> across NDA, CDS, AFCAT, and TES entries</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">85%</div>
                    <p className="text-gray-700"><strong>Success Rate</strong> through personalized approach and commitment to growth</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">12+</div>
                    <p className="text-gray-700"><strong>Years Experience</strong> shaping future officers of Indian Armed Forces</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="px-4 md:px-6 py-12 md:py-16 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 md:mb-12">
            <h2 className={`${isMobile ? 'text-2xl' : 'text-4xl'} font-bold text-gray-900 mb-3 md:mb-4`}>Why Choose Us</h2>
            <div className="w-16 md:w-20 h-1 bg-blue-600 mx-auto mb-4 md:mb-6"></div>
            <p className={`${isMobile ? 'text-base' : 'text-lg'} text-gray-600 mb-6 md:mb-10`}>What sets us apart from other coaching institutes</p>
          </div>

          <div className="space-y-5 md:space-y-6">
            <div className="flex gap-3 md:gap-4 items-start">
              <div className="flex-shrink-0">
                <Star className={`${isMobile ? 'w-5 h-5' : 'w-6 h-6'} text-yellow-500 fill-yellow-500`} />
              </div>
              <div>
                <h3 className={`${isMobile ? 'text-lg' : 'text-xl'} font-semibold text-gray-900 mb-1 md:mb-2`}>Trained by Ex-Defense Officers</h3>
                <p className={`${isMobile ? 'text-sm' : 'text-base'} text-gray-600 leading-relaxed`}>
                  {isMobile 
                    ? "Learn from officers who've cleared SSB and served. They know what assessors look for."
                    : "Learn directly from officers who've cleared SSB themselves and served in the Armed Forces. They know exactly what assessors look for because they've been on both sides of the table."
                  }
                </p>
              </div>
            </div>

            <div className="flex gap-3 md:gap-4 items-start">
              <div className="flex-shrink-0">
                <Star className={`${isMobile ? 'w-5 h-5' : 'w-6 h-6'} text-yellow-500 fill-yellow-500`} />
              </div>
              <div>
                <h3 className={`${isMobile ? 'text-lg' : 'text-xl'} font-semibold text-gray-900 mb-1 md:mb-2`}>Personalized Attention to Every Candidate</h3>
                <p className={`${isMobile ? 'text-sm' : 'text-base'} text-gray-600 leading-relaxed`}>
                  {isMobile
                    ? "Max 15 students per batch. Individual feedback and customized improvement plans."
                    : "We maintain a strict batch size of maximum 15 students. This ensures each candidate receives individual feedback, customized improvement plans, and one-on-one mentoring sessions regularly."
                  }
                </p>
              </div>
            </div>

            <div className="flex gap-3 md:gap-4 items-start">
              <div className="flex-shrink-0">
                <Star className={`${isMobile ? 'w-5 h-5' : 'w-6 h-6'} text-yellow-500 fill-yellow-500`} />
              </div>
              <div>
                <h3 className={`${isMobile ? 'text-lg' : 'text-xl'} font-semibold text-gray-900 mb-1 md:mb-2`}>Full-Scale SSB Infrastructure</h3>
                <p className={`${isMobile ? 'text-sm' : 'text-base'} text-gray-600 leading-relaxed`}>
                  {isMobile
                    ? "Real SSB conditions with full GTO ground, psychology lab, and interview chambers."
                    : "Practice in real SSB conditions with our full-sized GTO ground, psychology testing lab, conference room, and dedicated interview chambers. Experience the actual pressure before you face it."
                  }
                </p>
              </div>
            </div>

            <div className="flex gap-3 md:gap-4 items-start">
              <div className="flex-shrink-0">
                <Star className={`${isMobile ? 'w-5 h-5' : 'w-6 h-6'} text-yellow-500 fill-yellow-500`} />
              </div>
              <div>
                <h3 className={`${isMobile ? 'text-lg' : 'text-xl'} font-semibold text-gray-900 mb-1 md:mb-2`}>Focus on Personality, Not Just Preparation</h3>
                <p className={`${isMobile ? 'text-sm' : 'text-base'} text-gray-600 leading-relaxed`}>
                  {isMobile
                    ? "No tricks or rehearsed answers. Genuine OLQ development through continuous assessment."
                    : "We don't teach tricks or rehearsed answers. Our approach is to develop genuine Officer Like Qualities through continuous assessment, feedback, and real personality transformation over time."
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mentors */}
      <section className="px-6 py-16 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet Our Mentors</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600">Learn from officers who've walked the path</p>
          </div>

          <div className="relative">
            <div 
              className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              onScroll={handleMentorScroll}
            >
              {mentors.map((mentor, idx) => (
                <div
                  key={idx}
                  className="flex-shrink-0 w-40 snap-start bg-gradient-to-br from-blue-50 to-slate-50 rounded-xl p-4 border border-gray-200 text-center"
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-lg font-bold overflow-hidden">
                    {mentor.image ? (
                      <img
                        src={mentor.image}
                        alt={mentor.name}
                        className="w-full h-full object-cover rounded-full"
                      />
                    ) : (
                      mentor.initials
                    )}
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-1 leading-tight">{mentor.name}</h3>
                  <p className="text-xs text-blue-600 font-medium mb-1">{mentor.role}</p>
                  <p className="text-xs text-gray-600 leading-tight">{mentor.specialty}</p>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-6">
              <button className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:gap-3 transition-all text-sm">
                View All Mentors <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="px-6 py-16 bg-gradient-to-br from-blue-900 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <Award className="w-12 h-12 mx-auto mb-4 text-yellow-400" />
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Success Stories</h2>
            <p className="text-lg text-blue-100">Our candidates are now serving in the Indian Army, Navy, and Air Force</p>
          </div>

          <div 
            id="success-scroll"
            className="flex gap-3 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide mb-8 scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            onScroll={handleSuccessScroll}
          >
            {successStories.map((story, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 w-28 snap-start text-center"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full mx-auto mb-2 flex items-center justify-center text-gray-900 text-xl font-bold shadow-lg overflow-hidden">
                  {story.image ? (
                    <img
                      src={story.image}
                      alt={story.name}
                      className="w-full h-full object-cover rounded-full"
                    />
                  ) : (
                    story.initials
                  )}
                </div>
                <h4 className="text-sm font-semibold mb-1 leading-tight">{story.name}</h4>
                <p className="text-xs text-blue-200">{story.academy}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition-all text-sm">
              Read More Success Stories <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="px-6 py-16 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Approach</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600">How we transform aspirants into officers</p>
        </div>

        {isMobile ? (
          // Mobile Timeline - Original compact version
          <div className="bg-gradient-to-b from-blue-50 to-white rounded-2xl p-6">
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">1</div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-5 h-5 text-blue-600" />
                    <h3 className="text-lg font-bold text-gray-900">Deep Dive Assessment</h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Comprehensive 360-degree personality evaluation through mock tests and interviews to identify your strengths and improvement areas.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">2</div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="w-5 h-5 text-blue-600" />
                    <h3 className="text-lg font-bold text-gray-900">Your Personal Roadmap</h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Customized training blueprint tailored to your needs. Your mentor tracks progress daily and adjusts the plan as you grow.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">3</div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="w-5 h-5 text-blue-600" />
                    <h3 className="text-lg font-bold text-gray-900">Live The SSB Experience</h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Train in full-scale GTO ground, appear for mock tests, and face panel interviews. Real SSB will feel like practice.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">4</div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="w-5 h-5 text-blue-600" />
                    <h3 className="text-lg font-bold text-gray-900">Lifelong Mentorship</h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Continuous support through SSB attempts, medical reviews, and guidance until you join your academy and beyond.
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          // Desktop - Simple Line-wise Approach
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-white rounded-xl p-8 flex items-center gap-6 border-l-4 border-blue-600">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">1</div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <Sparkles className="w-7 h-7 text-blue-600" />
                  <h3 className="text-2xl font-bold text-gray-900">Deep Dive Assessment</h3>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Comprehensive 360-degree personality evaluation through mock tests, group discussions, and one-on-one interviews to identify your natural OLQs and areas needing improvement.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-white rounded-xl p-8 flex items-center gap-6 border-l-4 border-blue-600">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">2</div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <Target className="w-7 h-7 text-blue-600" />
                  <h3 className="text-2xl font-bold text-gray-900">Your Personal Roadmap</h3>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Customized training blueprint based on your assessment. Weak in group tasks? We focus on leadership. Struggle with interviews? We work on communication. Your mentor tracks and adjusts daily.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-white rounded-xl p-8 flex items-center gap-6 border-l-4 border-blue-600">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">3</div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <Shield className="w-7 h-7 text-blue-600" />
                  <h3 className="text-2xl font-bold text-gray-900">Live The SSB Experience</h3>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Train in full-scale GTO ground with real obstacles, appear for mock psychology tests, and face panel interviews with ex-officers. Real SSB will feel like just another practice session.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-white rounded-xl p-8 flex items-center gap-6 border-l-4 border-blue-600">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">4</div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <Users className="w-7 h-7 text-blue-600" />
                  <h3 className="text-2xl font-bold text-gray-900">Lifelong Mentorship</h3>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  We stay with you through SSB attempts, provide ongoing feedback, help with medical reviews, and guide you until academy. Even after recommendation, we're here to celebrate your journey.
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Final CTA */}
      <section className="px-6 py-20 bg-gradient-to-br from-blue-600 to-blue-800">
        <div className="max-w-3xl mx-auto text-center text-white">
          <BookOpen className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Explore our comprehensive training programs designed for NDA, CDS, AFCAT, and other defense entries
          </p>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-all shadow-xl hover:shadow-2xl transform hover:scale-105">
            View Our Courses
          </button>
        </div>
      </section>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}