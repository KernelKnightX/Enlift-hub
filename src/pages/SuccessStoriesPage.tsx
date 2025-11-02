import React, { useState, useEffect } from 'react';
import { Award, User, Quote, X, ArrowRight, Loader } from 'lucide-react';
import { getAllSuccessStories, SuccessStory } from '../services/successStoryService';

export default function SuccessStoriesPage() {
  const [stories, setStories] = useState<SuccessStory[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStory, setSelectedStory] = useState<SuccessStory | null>(null);
  
  useEffect(() => {
    // Fetch stories from Firebase
    const loadStories = async () => {
      try {
        const data = await getAllSuccessStories();
        setStories(data);
        setLoading(false);
      } catch (error) {
        console.error('Error loading stories:', error);
        setLoading(false);
      }
    };

    loadStories();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <Loader className="animate-spin w-10 h-10 text-blue-600 mx-auto mb-3" />
          <p className="text-slate-600">Loading success stories...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white py-8 md:py-12 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-md md:max-w-none mx-auto text-center">
            <Award className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-3 text-blue-400" />
            <h1 className="text-2xl md:text-4xl font-bold mb-2">Success Stories</h1>
            <p className="text-sm md:text-base text-blue-200">
              Real journeys of candidates who achieved their defence dreams
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 md:py-10">
        {stories.length === 0 ? (
          <div className="text-center py-12 max-w-md mx-auto">
            <Award className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-900 mb-1">No success stories yet</h3>
            <p className="text-sm text-slate-600">Success stories will be shared here soon.</p>
          </div>
        ) : (
          <>
            {/* Mobile: Stack */}
            <div className="md:hidden max-w-md mx-auto space-y-4">
              {stories.map(story => (
                <article key={story.id} className="bg-white rounded-xl shadow-sm p-4">
                  <div className="flex items-start gap-3 mb-3">
                    {story.photoUrl ? (
                      <img
                        src={story.photoUrl}
                        alt={story.studentName}
                        className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="w-6 h-6 text-blue-600" />
                      </div>
                    )}
                    <div className="flex-1">
                      <h3 className="text-sm font-bold text-slate-900">{story.studentName}</h3>
                      <p className="text-xs text-blue-600 font-semibold">{story.entryRecommended}</p>
                      {story.batch && (
                        <p className="text-xs text-slate-500 mt-0.5">{story.batch}</p>
                      )}
                    </div>
                  </div>

                  <div className="relative mb-3">
                    <Quote className="w-6 h-6 text-blue-200 absolute -top-1 -left-1" />
                    <p className="text-xs text-slate-600 leading-relaxed pl-5 italic line-clamp-3">
                      "{story.story}"
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedStory(story)}
                    className="flex items-center gap-1 text-blue-600 text-xs font-semibold"
                  >
                    Read Full Story <ArrowRight className="w-3 h-3" />
                  </button>
                </article>
              ))}
            </div>

            {/* Desktop: Grid */}
            <div className="hidden md:grid md:grid-cols-3 gap-6 mb-8">
              {stories.map(story => (
                <article key={story.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
                  <div className="flex items-start gap-4 mb-4">
                    {story.photoUrl ? (
                      <img
                        src={story.photoUrl}
                        alt={story.studentName}
                        className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                      />
                    ) : (
                      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="w-8 h-8 text-blue-600" />
                      </div>
                    )}
                    <div>
                      <h3 className="text-base font-bold text-slate-900">{story.studentName}</h3>
                      <p className="text-sm text-blue-600 font-semibold">{story.entryRecommended}</p>
                      {story.batch && (
                        <p className="text-xs text-slate-500 mt-1">{story.batch}</p>
                      )}
                    </div>
                  </div>

                  <div className="relative mb-4">
                    <Quote className="w-8 h-8 text-blue-200 absolute -top-2 -left-2" />
                    <p className="text-sm text-slate-600 leading-relaxed pl-6 italic line-clamp-4">
                      "{story.story}"
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedStory(story)}
                    className="flex items-center gap-2 text-blue-600 text-sm font-semibold hover:text-blue-700"
                  >
                    Read Full Story <ArrowRight className="w-4 h-4" />
                  </button>
                </article>
              ))}
            </div>
          </>
        )}

        {/* CTA */}
        <div className="max-w-md md:max-w-4xl mx-auto bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 md:p-10 text-center text-white">
          <Award className="w-10 h-10 md:w-12 md:h-12 mx-auto mb-3" />
          <h3 className="text-lg md:text-2xl font-bold mb-2 md:mb-3">Your Success Story Starts Here</h3>
          <p className="text-sm md:text-base mb-4 md:mb-6 opacity-90">
            Join thousands of successful candidates who achieved their defence career goals with us
          </p>
          <button
            onClick={() => window.location.href = '/programs'}
            className="bg-white hover:bg-slate-100 text-blue-600 font-bold px-6 py-3 rounded-xl transition"
          >
            Start Your Journey
          </button>
        </div>
      </div>

      {/* Full Story Modal */}
      {selectedStory && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="p-4 md:p-6 border-b border-slate-200 flex items-start justify-between">
              <div className="flex items-start gap-3 flex-1">
                {selectedStory.photoUrl ? (
                  <img
                    src={selectedStory.photoUrl}
                    alt={selectedStory.studentName}
                    className="w-12 h-12 md:w-16 md:h-16 rounded-full object-cover flex-shrink-0"
                  />
                ) : (
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-6 h-6 md:w-8 md:h-8 text-blue-600" />
                  </div>
                )}
                <div>
                  <h3 className="text-base md:text-xl font-bold text-slate-900">{selectedStory.studentName}</h3>
                  <p className="text-sm md:text-base text-blue-600 font-semibold">{selectedStory.entryRecommended}</p>
                  {selectedStory.batch && (
                    <p className="text-xs md:text-sm text-slate-500 mt-1">{selectedStory.batch}</p>
                  )}
                </div>
              </div>
              <button
                onClick={() => setSelectedStory(null)}
                className="p-2 hover:bg-slate-100 rounded-lg transition flex-shrink-0"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-4 md:p-6 overflow-y-auto flex-1">
              <div className="prose prose-sm md:prose-base max-w-none">
                {selectedStory.fullStory ? (
                  selectedStory.fullStory.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="text-sm md:text-base text-slate-700 leading-relaxed mb-4">
                      {paragraph}
                    </p>
                  ))
                ) : (
                  <p className="text-sm md:text-base text-slate-700 leading-relaxed">
                    {selectedStory.story}
                  </p>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 md:p-6 border-t border-slate-200 bg-slate-50">
              <div className="flex items-center justify-between">
                <div className="text-xs md:text-sm text-slate-600">
                  <strong>How Enlift Hub Helped:</strong> Personalized mentoring, mock SSB, expert faculty
                </div>
                <button
                  onClick={() => setSelectedStory(null)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 md:px-6 py-2 rounded-lg font-semibold text-sm transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}