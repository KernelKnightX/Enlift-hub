import { ExternalLink, BookOpen, Download, Search, Filter } from 'lucide-react';
import { useState } from 'react';

export default function NotesHubPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Notes' },
    { id: 'ssb', name: 'SSB Preparation' },
    { id: 'nda', name: 'NDA/CDS' },
    { id: 'afcat', name: 'AFCAT' },
    { id: 'physical', name: 'Physical Fitness' },
    { id: 'interview', name: 'Interview Prep' }
  ];

  const notesData = [
    {
      id: 1,
      title: "Complete SSB Interview Guide",
      description: "Comprehensive guide covering all aspects of SSB interviews including PIQ, psychology tests, and GTO tasks.",
      category: "ssb",
      type: "PDF",
      size: "2.5 MB",
      downloads: 1250,
      externalUrl: "https://noteshub.com/ssb-interview-guide",
      tags: ["SSB", "Interview", "Guide"]
    },
    {
      id: 2,
      title: "NDA Mathematics Formula Sheet",
      description: "Essential mathematical formulas and shortcuts for NDA entrance examination preparation.",
      category: "nda",
      type: "PDF",
      size: "1.8 MB",
      downloads: 890,
      externalUrl: "https://noteshub.com/nda-math-formulas",
      tags: ["NDA", "Mathematics", "Formulas"]
    },
    {
      id: 3,
      title: "Psychological Test Preparation",
      description: "Practice questions and strategies for TAT, WAT, SRT, and SDT psychological tests.",
      category: "ssb",
      type: "PDF",
      size: "3.2 MB",
      downloads: 2100,
      externalUrl: "https://noteshub.com/psychology-tests",
      tags: ["Psychology", "TAT", "WAT", "SRT"]
    },
    {
      id: 4,
      title: "AFCAT Previous Year Papers",
      description: "Collection of AFCAT question papers from 2015-2023 with detailed solutions.",
      category: "afcat",
      type: "PDF",
      size: "4.1 MB",
      downloads: 1650,
      externalUrl: "https://noteshub.com/afcat-papers",
      tags: ["AFCAT", "Previous Papers", "Solutions"]
    },
    {
      id: 5,
      title: "Physical Fitness Training Manual",
      description: "Complete training guide for SSB physical fitness tests including exercises and diet plans.",
      category: "physical",
      type: "PDF",
      size: "5.7 MB",
      downloads: 980,
      externalUrl: "https://noteshub.com/physical-fitness",
      tags: ["Fitness", "Training", "Exercises"]
    },
    {
      id: 6,
      title: "Group Discussion Techniques",
      description: "Master the art of group discussions with proven strategies and practice topics.",
      category: "interview",
      type: "PDF",
      size: "1.9 MB",
      downloads: 1450,
      externalUrl: "https://noteshub.com/gd-techniques",
      tags: ["GD", "Group Discussion", "Communication"]
    },
    {
      id: 7,
      title: "CDS General Knowledge Notes",
      description: "Comprehensive notes covering history, geography, polity, and current affairs for CDS exam.",
      category: "nda",
      type: "PDF",
      size: "6.3 MB",
      downloads: 1200,
      externalUrl: "https://noteshub.com/cds-gk-notes",
      tags: ["CDS", "GK", "Current Affairs"]
    },
    {
      id: 8,
      title: "SSB GTO Tasks Explained",
      description: "Detailed explanation of all GTO tasks with examples and evaluation criteria.",
      category: "ssb",
      type: "PDF",
      size: "4.8 MB",
      downloads: 1850,
      externalUrl: "https://noteshub.com/gto-tasks",
      tags: ["GTO", "Group Tasks", "Evaluation"]
    }
  ];

  const filteredNotes = notesData.filter(note => {
    const matchesSearch = note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         note.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         note.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || note.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleExternalLink = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-600 to-green-800 text-white">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Notes Hub</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Access comprehensive study materials, practice papers, and expert-curated notes for defense examinations.
            </p>
          </div>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search notes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
                    selectedCategory === category.id
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Notes Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNotes.map(note => (
            <div key={note.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium text-green-600 uppercase">{note.type}</span>
                </div>
                <span className="text-sm text-gray-500">{note.size}</span>
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-2">{note.title}</h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-3">{note.description}</p>

              <div className="flex flex-wrap gap-1 mb-4">
                {note.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span>{note.downloads} downloads</span>
                <span className={`px-2 py-1 rounded text-xs ${
                  note.category === 'ssb' ? 'bg-blue-100 text-blue-800' :
                  note.category === 'nda' ? 'bg-purple-100 text-purple-800' :
                  note.category === 'afcat' ? 'bg-orange-100 text-orange-800' :
                  note.category === 'physical' ? 'bg-red-100 text-red-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {categories.find(cat => cat.id === note.category)?.name}
                </span>
              </div>

              <button
                onClick={() => handleExternalLink(note.externalUrl)}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                <Download className="w-4 h-4" />
                Access Notes
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {filteredNotes.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No notes found</h3>
            <p className="text-gray-600">Try adjusting your search terms or filters</p>
          </div>
        )}

        {/* Call to Action */}
        <div className="bg-green-600 text-white rounded-lg p-8 mt-12 text-center">
          <h3 className="text-2xl font-bold mb-4">Need More Study Materials?</h3>
          <p className="text-green-100 mb-6 max-w-2xl mx-auto">
            Our comprehensive Notes Hub contains thousands of study materials, practice papers, and expert guidance.
            Visit our external Notes Hub website for complete access to all resources.
          </p>
          <button
            onClick={() => handleExternalLink('https://noteshub.com')}
            className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center gap-2"
          >
            Visit Notes Hub
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}