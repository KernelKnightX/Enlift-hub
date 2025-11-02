import React from 'react';
import { Shield, Target, Heart, Users, Award, TrendingUp, Clock, BookOpen } from 'lucide-react';

export default function AboutUsPage() {
  const stats = [
    { number: "5000+", label: "Officers Recommended", icon: Award },
    { number: "92%", label: "Success Rate", icon: TrendingUp },
    { number: "15+", label: "Years Experience", icon: Clock },
    { number: "50+", label: "Expert Faculty", icon: Users }
  ];

  const team = [
    {
      name: "Col. Rajesh Kumar (Retd.)",
      role: "Founder & Chief Mentor",
      bio: "Ex-SSB Assessor with 20+ years of experience in Indian Army. Specialized in personality development and GTO training."
    },
    {
      name: "Maj. Sanjay Ghosh (Retd.)",
      role: "CEO & Operations Head",
      bio: "Former Army officer with expertise in strategic planning. Manages training operations and student development programs."
    },
    {
      name: "Dr. Priya Sharma",
      role: "Chief Psychology Trainer",
      bio: "PhD in Psychology, specializing in TAT, WAT, and SRT. 12+ years of SSB psychological test training experience."
    },
    {
      name: "Capt. Amit Singh (Retd.)",
      role: "GTO & Physical Training Expert",
      bio: "Ex-Army Captain with extensive GTO experience. Conducts outdoor group tasks and obstacle course training."
    },
    {
      name: "Wing Cdr. Verma (Retd.)",
      role: "Interview & Communication Trainer",
      bio: "Retired Air Force officer specializing in personal interviews, group discussions, and communication skills."
    },
    {
      name: "Lt. Cdr. Arjun Rao (Retd.)",
      role: "Navy Entry Specialist",
      bio: "Former Navy officer guiding candidates for Navy and Coast Guard entries with specialized training modules."
    }
  ];

  const whyChooseUs = [
    {
      icon: Users,
      title: "Ex-Defence Officers as Trainers",
      desc: "Learn from retired Colonels, Majors, and ex-SSB assessors who understand the selection process inside-out"
    },
    {
      icon: Target,
      title: "India's Largest GTO Ground",
      desc: "165+ obstacles and real SSB simulation environment for authentic hands-on training experience"
    },
    {
      icon: BookOpen,
      title: "Personalized One-on-One Mentorship",
      desc: "Small batch sizes ensure individual attention, weakness analysis, and customized improvement plans"
    },
    {
      icon: Award,
      title: "Proven Track Record",
      desc: "92% recommendation rate with officers serving in all three forces - Army, Navy, and Air Force"
    },
    {
      icon: Clock,
      title: "Comprehensive 5-Day Mock SSB",
      desc: "Complete simulation of actual SSB interview including screening, psych tests, GTO, and personal interview"
    },
    {
      icon: Heart,
      title: "Lifetime Support & Guidance",
      desc: "Free refresher courses, repeaters program, and post-recommendation guidance until you join the forces"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white py-8 md:py-12 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-md md:max-w-none mx-auto text-center">
            <Shield className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-3 text-blue-400" />
            <h1 className="text-2xl md:text-4xl font-bold mb-2">About Enlift Hub</h1>
            <p className="text-sm md:text-base text-blue-200 mb-1">
              Empowering Dreams. Shaping Futures.
            </p>
            <p className="text-xs md:text-sm text-blue-300">
              Your gateway to SSB success and defence excellence
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 md:py-10">
        {/* Stats */}
        <div className="max-w-md md:max-w-none mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-4 md:p-6 shadow-sm text-center">
              <stat.icon className="w-6 h-6 md:w-8 md:h-8 mx-auto mb-2 text-blue-600" />
              <div className="text-xl md:text-3xl font-bold text-slate-900">{stat.number}</div>
              <div className="text-xs md:text-sm text-slate-600 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Our Mission */}
        <div className="max-w-md md:max-w-4xl mx-auto bg-white rounded-xl p-5 md:p-8 shadow-sm mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-3 md:mb-4">Our Mission</h2>
          <p className="text-sm md:text-base text-slate-700 leading-relaxed mb-4">
            At Enlift Hub, we transform SSB aspirants into confident future officers of the Indian Armed Forces. Our mission is to provide world-class training that goes beyond exam preparation—we build character, develop leadership qualities, and instill the values that define military excellence.
          </p>
          <p className="text-sm md:text-base text-slate-700 leading-relaxed">
            Founded by ex-defence officers and SSB assessors, we understand what the selection board looks for. We don't just teach techniques; we develop personalities, strengthen weaknesses, and bring out the officer-like qualities that already exist within each candidate.
          </p>
        </div>

        {/* What We Excel At */}
        <div className="max-w-md md:max-w-none mx-auto mb-8">
          <h2 className="text-xl md:text-3xl font-bold text-slate-900 text-center mb-4 md:mb-6">
            What Makes Us India's Best SSB Academy
          </h2>
          
          {/* Mobile: Stack */}
          <div className="md:hidden space-y-3">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 mb-1">{item.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop: Grid */}
          <div className="hidden md:grid md:grid-cols-2 gap-6">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Meet Our Team */}
        <div className="max-w-md md:max-w-none mx-auto mb-8">
          <h2 className="text-xl md:text-3xl font-bold text-slate-900 text-center mb-4 md:mb-6">
            Meet Our Expert Faculty
          </h2>
          <p className="text-sm md:text-base text-slate-600 text-center mb-6 max-w-2xl mx-auto">
            Trained by ex-defence officers who have lived the military life and understand what SSB assessors look for
          </p>
          
          {/* Mobile: Stack */}
          <div className="md:hidden space-y-3">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-slate-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-slate-900">{member.name}</h3>
                    <p className="text-xs text-blue-600 font-semibold mb-2">{member.role}</p>
                    <p className="text-xs text-slate-600 leading-relaxed">{member.bio}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop: Grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-6">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
                <div className="h-48 bg-slate-200 flex items-center justify-center">
                  <Users className="w-16 h-16 text-slate-400" />
                </div>
                <div className="p-6">
                  <h3 className="text-base font-bold text-slate-900 mb-1">{member.name}</h3>
                  <p className="text-sm text-blue-600 font-semibold mb-3">{member.role}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Our Values */}
        <div className="max-w-md md:max-w-none mx-auto mb-8">
          <h2 className="text-xl md:text-3xl font-bold text-slate-900 text-center mb-6">
            Our Core Values
          </h2>
          
          <div className="grid md:grid-cols-3 gap-4 md:gap-6">
            <div className="bg-gradient-to-br from-blue-900 to-slate-900 rounded-xl p-5 md:p-8 text-white text-center">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-3 md:mb-4">
                <Target className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <h3 className="text-base md:text-xl font-bold mb-2 md:mb-3">Excellence</h3>
              <p className="text-xs md:text-sm text-blue-200 leading-relaxed">
                We pursue the highest standards in training, ensuring every candidate receives world-class preparation and guidance
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-900 to-slate-900 rounded-xl p-5 md:p-8 text-white text-center">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-3 md:mb-4">
                <Heart className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <h3 className="text-base md:text-xl font-bold mb-2 md:mb-3">Integrity</h3>
              <p className="text-xs md:text-sm text-blue-200 leading-relaxed">
                Honesty, transparency, and ethical conduct form the foundation of our academy and training methodology
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-900 to-slate-900 rounded-xl p-5 md:p-8 text-white text-center">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-3 md:mb-4">
                <Users className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <h3 className="text-base md:text-xl font-bold mb-2 md:mb-3">Community</h3>
              <p className="text-xs md:text-sm text-blue-200 leading-relaxed">
                We foster a supportive environment where candidates grow together, share experiences, and build lifelong bonds
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="max-w-md md:max-w-4xl mx-auto bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 md:p-10 text-center text-white">
          <Award className="w-10 h-10 md:w-12 md:h-12 mx-auto mb-3" />
          <h3 className="text-lg md:text-2xl font-bold mb-2 md:mb-3">Ready to Start Your SSB Journey?</h3>
          <p className="text-sm md:text-base mb-4 md:mb-6 opacity-90">
            Join India's most trusted SSB academy and transform your dream into reality
          </p>
          <button
            onClick={() => window.location.href = '/programs'}
            className="bg-white hover:bg-slate-100 text-blue-600 font-bold px-6 py-3 rounded-xl transition"
          >
            Explore Our Programs
          </button>
        </div>
      </div>
    </div>
  );
}