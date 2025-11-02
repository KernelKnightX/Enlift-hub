import React from 'react';
import { Shield, Calendar, Target, CheckCircle, Book, Users, Brain, MessageSquare, Award, ArrowRight } from 'lucide-react';

export default function AboutSSBPage() {
  const stages = [
    {
      day: 'Day 1',
      title: 'Screening',
      icon: Book,
      tests: ['OIR Test', 'PPDT', 'Group Discussion'],
    },
    {
      day: 'Day 2',
      title: 'Psychology',
      icon: Brain,
      tests: ['TAT', 'WAT', 'SRT', 'Self Description'],
    },
    {
      day: 'Day 3-4',
      title: 'GTO Tasks',
      icon: Users,
      tests: ['Group Tasks', 'Command Task', 'Obstacles', 'Lecturette'],
    },
    {
      day: 'Day 5',
      title: 'Interview',
      icon: MessageSquare,
      tests: ['Personal Interview', 'Conference', 'Final Result'],
    }
  ];

  const olqGroups = [
    {
      title: 'Planning & Organizing',
      qualities: ['Intelligence', 'Reasoning', 'Organizing', 'Expression']
    },
    {
      title: 'Social Adjustment',
      qualities: ['Adaptability', 'Cooperation', 'Responsibility', 'Team Spirit']
    },
    {
      title: 'Social Effectiveness',
      qualities: ['Initiative', 'Confidence', 'Influence', 'Liveliness']
    },
    {
      title: 'Dynamic',
      qualities: ['Determination', 'Courage', 'Stamina', 'Quick Decision']
    }
  ];

  const entries = ['NDA', 'CDS', 'AFCAT', 'INET', 'TGC', 'NCC'];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white py-8 md:py-12 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-md md:max-w-none mx-auto text-center">
            <Shield className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-3 text-blue-400" />
            <h1 className="text-2xl md:text-4xl font-bold mb-2">About SSB</h1>
            <p className="text-sm md:text-base text-blue-200">
              5-Day Selection Process for Indian Armed Forces
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 md:py-10">
        {/* Quick Info - Mobile Stack, Desktop Row */}
        <div className="max-w-md md:max-w-none mx-auto grid md:grid-cols-2 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-5 h-5 text-blue-600" />
              <h3 className="text-base md:text-lg font-bold text-slate-900">Purpose</h3>
            </div>
            <p className="text-sm text-slate-600">
              To select candidates with leadership potential and officer-like qualities for Indian Army, Navy, and Air Force
            </p>
          </div>
          
          <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <Calendar className="w-5 h-5 text-blue-600" />
              <h3 className="text-base md:text-lg font-bold text-slate-900">Entry Routes</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {entries.map((entry) => (
                <span key={entry} className="bg-blue-50 px-3 py-1 rounded-lg text-xs font-semibold text-slate-700">
                  {entry}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 5-Day Process */}
        <div className="max-w-md md:max-w-none mx-auto mb-8">
          <h2 className="text-xl md:text-3xl font-bold text-slate-900 text-center mb-4 md:mb-6">
            5-Day Selection Process
          </h2>
          
          {/* Mobile: Stack */}
          <div className="md:hidden space-y-3">
            {stages.map((stage, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="bg-blue-600 p-3 text-white flex items-center gap-2">
                  <stage.icon className="w-5 h-5" />
                  <div>
                    <div className="text-xs font-semibold">{stage.day}</div>
                    <div className="font-bold">{stage.title}</div>
                  </div>
                </div>
                <div className="p-3">
                  <ul className="space-y-1">
                    {stage.tests.map((test, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                        <CheckCircle className="w-3 h-3 text-blue-500 flex-shrink-0" />
                        <span>{test}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop: Single Row */}
          <div className="hidden md:grid md:grid-cols-4 gap-4">
            {stages.map((stage, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
                <div className="bg-blue-600 p-4 text-white">
                  <stage.icon className="w-6 h-6 mb-2" />
                  <div className="text-xs font-semibold mb-1">{stage.day}</div>
                  <div className="text-lg font-bold">{stage.title}</div>
                </div>
                <div className="p-4">
                  <ul className="space-y-2">
                    {stage.tests.map((test, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                        <CheckCircle className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                        <span>{test}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* OLQs */}
        <div className="max-w-md md:max-w-none mx-auto mb-8">
          <h2 className="text-xl md:text-3xl font-bold text-slate-900 text-center mb-2">
            Officer-Like Qualities
          </h2>
          <p className="text-sm text-slate-600 text-center mb-4 md:mb-6">
            15 core traits assessed across 4 categories
          </p>
          
          {/* Mobile: Stack */}
          <div className="md:hidden space-y-3">
            {olqGroups.map((group, index) => (
              <div key={index} className="bg-white rounded-xl p-4 shadow-sm">
                <h3 className="text-sm font-bold text-blue-600 mb-2">{group.title}</h3>
                <div className="grid grid-cols-2 gap-2">
                  {group.qualities.map((quality, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                      <span className="text-xs text-slate-600">{quality}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Desktop: Single Row */}
          <div className="hidden md:grid md:grid-cols-4 gap-4">
            {olqGroups.map((group, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-900 to-slate-900 rounded-xl p-6 text-white">
                <h3 className="text-base font-bold mb-4 text-blue-400">{group.title}</h3>
                <div className="space-y-2">
                  {group.qualities.map((quality, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                      <span className="text-sm text-slate-300">{quality}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="max-w-md md:max-w-4xl mx-auto bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 md:p-10 text-center text-white">
          <Award className="w-10 h-10 md:w-12 md:h-12 mx-auto mb-3" />
          <h3 className="text-lg md:text-2xl font-bold mb-2 md:mb-3">Ready to Begin Your SSB Journey?</h3>
          <p className="text-sm md:text-base mb-4 md:mb-6 opacity-90">
            Join our comprehensive SSB preparation with expert mentors and proven strategies
          </p>
          <button
            onClick={() => window.location.href = '/programs'}
            className="bg-white hover:bg-slate-100 text-blue-600 font-bold px-6 py-3 rounded-xl transition inline-flex items-center gap-2"
          >
            Explore Programs <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}