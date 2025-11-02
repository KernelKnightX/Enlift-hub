import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { BlogPost, getAllBlogPosts, createBlogPost, updateBlogPost, deleteBlogPost } from '../services/blogService';
import { Program, getAllPrograms, createProgram, updateProgram, deleteProgram } from '../services/programService';
import { SuccessStory, getAllSuccessStories, createSuccessStory, updateSuccessStory, deleteSuccessStory } from '../services/successStoryService';
import { Plus, Edit, Trash2, Eye, EyeOff, Save, X, BookOpen, Users, Award } from 'lucide-react';

export default function AdminPage() {
  const { user, userProfile } = useAuth();
  const [activeTab, setActiveTab] = useState<'blogs' | 'programs' | 'successStories'>('blogs');
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [successStories, setSuccessStories] = useState<SuccessStory[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [editingProgram, setEditingProgram] = useState<Program | null>(null);
  const [editingSuccessStory, setEditingSuccessStory] = useState<SuccessStory | null>(null);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [message, setMessage] = useState('');

  // Check if user is admin (you can modify this logic based on your admin user identification)
  const isAdmin = user && userProfile && (user.email === 'admin@enlifhub.com' || user.email === 'harshjoshi91577@gmail.com' || user.email === 'harshjoshi91577@gmail.com' || userProfile.role === 'admin');

  useEffect(() => {
    if (isAdmin) {
      loadData();
    }
  }, [isAdmin, activeTab]);

  const loadData = async () => {
    try {
      setLoading(true);
      if (activeTab === 'blogs') {
        const blogData = await getAllBlogPosts(true);
        setBlogs(blogData);
      } else if (activeTab === 'programs') {
        const programData = await getAllPrograms(true);
        setPrograms(programData);
      } else if (activeTab === 'successStories') {
        const successStoryData = await getAllSuccessStories(true);
        setSuccessStories(successStoryData);
      }
    } catch (error: any) {
      setMessage('Error loading data: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    if (name === 'features') {
      const featuresArray = value.split('\n').filter(feature => feature.trim());
      setFormData(prev => ({ ...prev, [name]: featuresArray }));
    } else if (name === 'tags') {
      const tagsArray = value.split(',').map(tag => tag.trim()).filter(tag => tag);
      setFormData(prev => ({ ...prev, [name]: tagsArray }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : type === 'number' ? Number(value) : value,
      }));
    }
  };

  const resetForm = () => {
    setFormData({
      published: true, // Default to published for success stories
    });
  };

  const handleCreateBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    try {
      await createBlogPost({
        title: formData.title,
        excerpt: formData.excerpt,
        content: formData.content,
        author: formData.author,
        date: new Date().toISOString().split('T')[0],
        category: formData.category,
        readTime: formData.readTime,
        image: formData.image || undefined,
        tags: formData.tags || [],
        published: formData.published,
      });

      setMessage('Blog created successfully!');
      setShowCreateForm(false);
      resetForm();
      loadData();
    } catch (error: any) {
      setMessage('Error creating blog: ' + error.message);
    }
  };

  const handleCreateProgram = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    try {
      await createProgram({
        name: formData.name,
        description: formData.description,
        duration: formData.duration,
        mode: formData.mode,
        timing: formData.timing,
        price: formData.price,
        features: formData.features || [],
        image: formData.image || undefined,
        active: formData.active,
      });

      setMessage('Program created successfully!');
      setShowCreateForm(false);
      resetForm();
      loadData();
    } catch (error: any) {
      setMessage('Error creating program: ' + error.message);
    }
  };

  const handleCreateSuccessStory = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    try {
      // If there's a photo file, we'll store it as a data URL for now
      // In production, you'd upload to Firebase Storage
      let photoUrl = undefined;
      if (formData.photoFile) {
        photoUrl = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onload = (e) => resolve(e.target?.result as string);
          reader.readAsDataURL(formData.photoFile);
        });
      }

      await createSuccessStory({
        studentName: formData.studentName,
        entryRecommended: formData.entryRecommended,
        story: formData.story,
        photoUrl: photoUrl,
        published: formData.published,
      });

      setMessage('Success story created successfully!');
      setShowCreateForm(false);
      resetForm();
      loadData();
    } catch (error: any) {
      setMessage('Error creating success story: ' + error.message);
    }
  };

  const handleUpdateBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBlog) return;

    setMessage('');

    try {
      await updateBlogPost(editingBlog.id!, {
        title: formData.title,
        excerpt: formData.excerpt,
        content: formData.content,
        author: formData.author,
        category: formData.category,
        readTime: formData.readTime,
        image: formData.image || undefined,
        tags: formData.tags || [],
        published: formData.published,
      });

      setMessage('Blog updated successfully!');
      setEditingBlog(null);
      resetForm();
      loadData();
    } catch (error: any) {
      setMessage('Error updating blog: ' + error.message);
    }
  };

  const handleUpdateProgram = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProgram) return;

    setMessage('');

    try {
      await updateProgram(editingProgram.id!, {
        name: formData.name,
        description: formData.description,
        duration: formData.duration,
        mode: formData.mode,
        timing: formData.timing,
        price: formData.price,
        features: formData.features || [],
        image: formData.image || undefined,
        active: formData.active,
      });

      setMessage('Program updated successfully!');
      setEditingProgram(null);
      resetForm();
      loadData();
    } catch (error: any) {
      setMessage('Error updating program: ' + error.message);
    }
  };

  const handleUpdateSuccessStory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSuccessStory) return;

    setMessage('');

    try {
      await updateSuccessStory(editingSuccessStory.id!, {
        studentName: formData.studentName,
        entryRecommended: formData.entryRecommended,
        story: formData.story,
        photoUrl: formData.photoUrl || undefined,
        published: formData.published,
      });

      setMessage('Success story updated successfully!');
      setEditingSuccessStory(null);
      resetForm();
      loadData();
    } catch (error: any) {
      setMessage('Error updating success story: ' + error.message);
    }
  };

  const handleEditBlog = (blog: BlogPost) => {
    setEditingBlog(blog);
    setFormData({
      title: blog.title,
      excerpt: blog.excerpt,
      content: blog.content,
      author: blog.author,
      category: blog.category,
      readTime: blog.readTime,
      image: blog.image || '',
      tags: blog.tags.join(', '),
      published: blog.published,
    });
  };

  const handleEditProgram = (program: Program) => {
    setEditingProgram(program);
    setFormData({
      name: program.name,
      description: program.description,
      duration: program.duration,
      mode: program.mode,
      timing: program.timing,
      price: program.price,
      features: program.features.join('\n'),
      image: program.image || '',
      active: program.active,
    });
  };

  const handleEditSuccessStory = (story: SuccessStory) => {
    setEditingSuccessStory(story);
    setFormData({
      studentName: story.studentName,
      entryRecommended: story.entryRecommended,
      story: story.story,
      photoUrl: story.photoUrl || '',
      published: story.published,
      photoFile: undefined, // Reset file input when editing
    });
  };

  const handleDeleteBlog = async (blogId: string) => {
    if (!confirm('Are you sure you want to delete this blog post?')) return;

    try {
      await deleteBlogPost(blogId);
      setMessage('Blog deleted successfully!');
      loadData();
    } catch (error: any) {
      setMessage('Error deleting blog: ' + error.message);
    }
  };

  const handleDeleteProgram = async (programId: string) => {
    if (!confirm('Are you sure you want to delete this program?')) return;

    try {
      await deleteProgram(programId);
      setMessage('Program deleted successfully!');
      loadData();
    } catch (error: any) {
      setMessage('Error deleting program: ' + error.message);
    }
  };

  const handleDeleteSuccessStory = async (storyId: string) => {
    if (!confirm('Are you sure you want to delete this success story?')) return;

    try {
      await deleteSuccessStory(storyId);
      setMessage('Success story deleted successfully!');
      loadData();
    } catch (error: any) {
      setMessage('Error deleting success story: ' + error.message);
    }
  };

  const toggleBlogPublishStatus = async (blog: BlogPost) => {
    try {
      await updateBlogPost(blog.id!, { published: !blog.published });
      setMessage(`Blog ${!blog.published ? 'published' : 'unpublished'} successfully!`);
      loadData();
    } catch (error: any) {
      setMessage('Error updating publish status: ' + error.message);
    }
  };

  const toggleProgramActiveStatus = async (program: Program) => {
    try {
      await updateProgram(program.id!, { active: !program.active });
      setMessage(`Program ${!program.active ? 'activated' : 'deactivated'} successfully!`);
      loadData();
    } catch (error: any) {
      setMessage('Error updating active status: ' + error.message);
    }
  };

  const toggleSuccessStoryPublishStatus = async (story: SuccessStory) => {
    try {
      await updateSuccessStory(story.id!, { published: !story.published });
      setMessage(`Success story ${!story.published ? 'published' : 'unpublished'} successfully!`);
      loadData();
    } catch (error: any) {
      setMessage('Error updating publish status: ' + error.message);
    }
  };

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h1>
          <p className="text-gray-600">You don't have permission to access this page.</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-gray-600 mt-4">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
          <button
            onClick={() => setShowCreateForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Create New {activeTab === 'blogs' ? 'Blog' : activeTab === 'programs' ? 'Program' : 'Success Story'}
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab('blogs')}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors flex items-center gap-2 ${
              activeTab === 'blogs'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Blogs ({blogs.length})
          </button>
          <button
            onClick={() => setActiveTab('programs')}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors flex items-center gap-2 ${
              activeTab === 'programs'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <Users className="w-4 h-4" />
            Programs ({programs.length})
          </button>
          <button
            onClick={() => setActiveTab('successStories')}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors flex items-center gap-2 ${
              activeTab === 'successStories'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <Award className="w-4 h-4" />
            Success Stories ({successStories.length})
          </button>
        </div>

        {message && (
          <div className={`mb-6 px-4 py-3 rounded-lg ${
            message.includes('Error') ? 'bg-red-50 border border-red-200 text-red-700' : 'bg-green-50 border border-green-200 text-green-700'
          }`}>
            {message}
          </div>
        )}

        {/* Create/Edit Form */}
        {(showCreateForm || editingBlog || editingProgram || editingSuccessStory) && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                {editingBlog || editingProgram || editingSuccessStory ? 'Edit' : 'Create New'} {activeTab === 'blogs' ? 'Blog Post' : activeTab === 'programs' ? 'Program' : 'Success Story'}
              </h2>
              <button
                onClick={() => {
                  setShowCreateForm(false);
                  setEditingBlog(null);
                  setEditingProgram(null);
                  setEditingSuccessStory(null);
                  resetForm();
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={activeTab === 'blogs' ?
              (editingBlog ? handleUpdateBlog : handleCreateBlog) :
              activeTab === 'programs' ?
              (editingProgram ? handleUpdateProgram : handleCreateProgram) :
              (editingSuccessStory ? handleUpdateSuccessStory : handleCreateSuccessStory)
            } className="space-y-4">
              {activeTab === 'blogs' ? (
                // Blog Form
                <>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                      <input
                        type="text"
                        name="title"
                        value={formData.title || ''}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Author *</label>
                      <input
                        type="text"
                        name="author"
                        value={formData.author || ''}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Excerpt *</label>
                    <textarea
                      name="excerpt"
                      value={formData.excerpt || ''}
                      onChange={handleInputChange}
                      required
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Content *</label>
                    <textarea
                      name="content"
                      value={formData.content || ''}
                      onChange={handleInputChange}
                      required
                      rows={8}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
                      <select
                        name="category"
                        value={formData.category || 'ssb-tips'}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="ssb-tips">SSB Tips</option>
                        <option value="success-stories">Success Stories</option>
                        <option value="preparation">Preparation Guide</option>
                        <option value="news">Defense News</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Read Time *</label>
                      <input
                        type="text"
                        name="readTime"
                        value={formData.readTime || ''}
                        onChange={handleInputChange}
                        placeholder="e.g., 5 min read"
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                      <input
                        type="url"
                        name="image"
                        value={formData.image || ''}
                        onChange={handleInputChange}
                        placeholder="Optional image URL"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Tags (comma-separated)</label>
                    <input
                      type="text"
                      name="tags"
                      value={formData.tags || ''}
                      onChange={handleInputChange}
                      placeholder="e.g., SSB, Interview, Tips"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </>
              ) : activeTab === 'programs' ? (
                // Program Form
                <>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Program Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name || ''}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹) *</label>
                      <input
                        type="number"
                        name="price"
                        value={formData.price || ''}
                        onChange={handleInputChange}
                        required
                        min="0"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                    <textarea
                      name="description"
                      value={formData.description || ''}
                      onChange={handleInputChange}
                      required
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Duration *</label>
                      <input
                        type="text"
                        name="duration"
                        value={formData.duration || ''}
                        onChange={handleInputChange}
                        placeholder="e.g., 3 Months"
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Mode *</label>
                      <select
                        name="mode"
                        value={formData.mode || 'Online'}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="Online">Online</option>
                        <option value="Offline">Offline</option>
                        <option value="Hybrid">Hybrid</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Timing *</label>
                      <input
                        type="text"
                        name="timing"
                        value={formData.timing || ''}
                        onChange={handleInputChange}
                        placeholder="e.g., Weekends 9AM-5PM"
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Features (one per line)</label>
                    <textarea
                      name="features"
                      value={formData.features || ''}
                      onChange={handleInputChange}
                      placeholder="• Feature 1&#10;• Feature 2&#10;• Feature 3"
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                    <input
                      type="url"
                      name="image"
                      value={formData.image || ''}
                      onChange={handleInputChange}
                      placeholder="Optional image URL"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </>
              ) : (
                // Success Story Form
                <>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Student Name *</label>
                      <input
                        type="text"
                        name="studentName"
                        value={formData.studentName || ''}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Entry Recommended *</label>
                      <input
                        type="text"
                        name="entryRecommended"
                        value={formData.entryRecommended || ''}
                        onChange={handleInputChange}
                        placeholder="e.g., NDA, CDS, AFCAT"
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Story *</label>
                    <textarea
                      name="story"
                      value={formData.story || ''}
                      onChange={handleInputChange}
                      required
                      rows={8}
                      placeholder="Share the student's success story..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Student Photo</label>
                    <input
                      type="file"
                      name="photoFile"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          setFormData(prev => ({ ...prev, photoFile: file }));
                        }
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    {formData.photoFile && (
                      <p className="text-sm text-gray-600 mt-1">
                        Selected: {formData.photoFile.name}
                      </p>
                    )}
                  </div>
                </>
              )}

              <div className="flex items-center">
                <input
                  type="checkbox"
                  name={activeTab === 'blogs' ? 'published' : activeTab === 'programs' ? 'active' : 'published'}
                  checked={formData[activeTab === 'blogs' || activeTab === 'successStories' ? 'published' : 'active'] || false}
                  onChange={handleInputChange}
                  className="mr-2"
                />
                <label className="text-sm font-medium text-gray-700">
                  {activeTab === 'blogs' || activeTab === 'successStories' ? 'Publish immediately' : 'Make program active'}
                </label>
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  {editingBlog || editingProgram || editingSuccessStory ? 'Update' : 'Create'} {activeTab === 'blogs' ? 'Blog' : activeTab === 'programs' ? 'Program' : 'Success Story'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowCreateForm(false);
                    setEditingBlog(null);
                    setEditingProgram(null);
                    setEditingSuccessStory(null);
                    resetForm();
                  }}
                  className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-6 rounded-lg"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Content List */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">
              All {activeTab === 'blogs' ? 'Blog Posts' : activeTab === 'programs' ? 'Programs' : 'Success Stories'} ({activeTab === 'blogs' ? blogs.length : activeTab === 'programs' ? programs.length : successStories.length})
            </h2>
          </div>

          <div className="divide-y divide-gray-200">
            {activeTab === 'blogs' ? (
              // Blogs List
              blogs.map(blog => (
                <div key={blog.id} className="p-6 hover:bg-gray-50">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{blog.title}</h3>
                      <p className="text-gray-600 text-sm mb-2 line-clamp-2">{blog.excerpt}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>By {blog.author}</span>
                        <span>{blog.category}</span>
                        <span>{blog.readTime}</span>
                        <span className={`px-2 py-1 rounded text-xs ${
                          blog.published ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {blog.published ? 'Published' : 'Draft'}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <button
                        onClick={() => toggleBlogPublishStatus(blog)}
                        className={`p-2 rounded-lg ${
                          blog.published
                            ? 'text-green-600 hover:bg-green-100'
                            : 'text-yellow-600 hover:bg-yellow-100'
                        }`}
                        title={blog.published ? 'Unpublish' : 'Publish'}
                      >
                        {blog.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                      <button
                        onClick={() => handleEditBlog(blog)}
                        className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteBlog(blog.id!)}
                        className="p-2 text-red-600 hover:bg-red-100 rounded-lg"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : activeTab === 'programs' ? (
              // Programs List
              programs.map(program => (
                <div key={program.id} className="p-6 hover:bg-gray-50">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{program.name}</h3>
                      <p className="text-gray-600 text-sm mb-2 line-clamp-2">{program.description}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>₹{program.price.toLocaleString()}</span>
                        <span>{program.duration}</span>
                        <span>{program.mode}</span>
                        <span className={`px-2 py-1 rounded text-xs ${
                          program.active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {program.active ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <button
                        onClick={() => toggleProgramActiveStatus(program)}
                        className={`p-2 rounded-lg ${
                          program.active
                            ? 'text-green-600 hover:bg-green-100'
                            : 'text-red-600 hover:bg-red-100'
                        }`}
                        title={program.active ? 'Deactivate' : 'Activate'}
                      >
                        {program.active ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                      <button
                        onClick={() => handleEditProgram(program)}
                        className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteProgram(program.id!)}
                        className="p-2 text-red-600 hover:bg-red-100 rounded-lg"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              // Success Stories List
              successStories.map(story => (
                <div key={story.id} className="p-6 hover:bg-gray-50">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{story.studentName}</h3>
                      <p className="text-gray-600 text-sm mb-2 line-clamp-2">{story.story}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>{story.entryRecommended}</span>
                        <span className={`px-2 py-1 rounded text-xs ${
                          story.published ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {story.published ? 'Published' : 'Draft'}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <button
                        onClick={() => toggleSuccessStoryPublishStatus(story)}
                        className={`p-2 rounded-lg ${
                          story.published
                            ? 'text-green-600 hover:bg-green-100'
                            : 'text-yellow-600 hover:bg-yellow-100'
                        }`}
                        title={story.published ? 'Unpublish' : 'Publish'}
                      >
                        {story.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                      <button
                        onClick={() => handleEditSuccessStory(story)}
                        className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteSuccessStory(story.id!)}
                        className="p-2 text-red-600 hover:bg-red-100 rounded-lg"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {(activeTab === 'blogs' ? blogs.length : activeTab === 'programs' ? programs.length : successStories.length) === 0 && (
            <div className="p-12 text-center">
              <div className="text-gray-400 mb-4">
                <Plus className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No {activeTab === 'blogs' ? 'blog posts' : activeTab === 'programs' ? 'programs' : 'success stories'} yet
              </h3>
              <p className="text-gray-600 mb-4">
                Create your first {activeTab === 'blogs' ? 'blog post' : activeTab === 'programs' ? 'program' : 'success story'} to get started.
              </p>
              <button
                onClick={() => setShowCreateForm(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg"
              >
                Create First {activeTab === 'blogs' ? 'Blog' : activeTab === 'programs' ? 'Program' : 'Success Story'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}