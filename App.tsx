
import React, { useState, useMemo } from 'react';
import Layout from './components/Layout';
import ArticleCard from './components/ArticleCard';
import ArticleDetail from './components/ArticleDetail';
import { MOCK_ARTICLES } from './constants';
import { SportCategory, User } from './types';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<SportCategory | 'ALL'>('ALL');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);

  const filteredArticles = useMemo(() => {
    if (activeCategory === 'ALL') return MOCK_ARTICLES;
    return MOCK_ARTICLES.filter(article => article.category === activeCategory);
  }, [activeCategory]);

  const selectedArticle = useMemo(() => {
    return MOCK_ARTICLES.find(a => a.id === selectedArticleId);
  }, [selectedArticleId]);

  const handleArticleClick = (id: string) => {
    setSelectedArticleId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setSelectedArticleId(null);
  };

  const handleCategoryChange = (cat: SportCategory | 'ALL') => {
    setActiveCategory(cat);
    setSelectedArticleId(null);
  };

  const handleSignIn = () => {
    // Simulating Google OAuth
    setUser({
      name: 'Julian Alvarez',
      email: 'julian.alvarez@gmail.com',
      avatar: 'https://i.pravatar.cc/150?u=julian'
    });
  };

  const handleSignOut = () => {
    setUser(null);
  };

  return (
    <Layout 
      activeCategory={activeCategory} 
      onCategoryChange={handleCategoryChange}
      user={user}
      onSignIn={handleSignIn}
      onSignOut={handleSignOut}
    >
      {selectedArticle ? (
        <ArticleDetail 
          article={selectedArticle} 
          onBack={handleBack} 
          user={user} 
          onSignIn={handleSignIn} 
        />
      ) : (
        <div className="space-y-12 animate-in fade-in duration-1000">
          {/* Featured Section */}
          {filteredArticles.length > 0 && activeCategory === 'ALL' && (
            <div className="relative">
              <div className="absolute -top-4 -left-4 bg-red-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest z-10 shadow-xl">
                Breaking News
              </div>
              <ArticleCard 
                article={filteredArticles[0]} 
                onClick={handleArticleClick} 
                featured 
              />
            </div>
          )}

          <div className="flex flex-col gap-10">
            <div className="flex items-center justify-between border-b border-white/5 pb-6">
               <h2 className="text-3xl font-black uppercase tracking-tighter text-white">
                 {activeCategory === 'ALL' ? 'The Front Page' : `${activeCategory} Central`}
               </h2>
               <div className="flex gap-4">
                 <button className="text-[10px] font-black text-blue-500 uppercase tracking-widest px-4 py-2 bg-blue-500/10 rounded-full">Recent</button>
                 <button className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-4 py-2 hover:text-slate-300 transition-colors">Popular</button>
               </div>
            </div>

            <div className="grid grid-cols-1 gap-12">
              {filteredArticles
                .filter((_, idx) => (activeCategory === 'ALL' ? idx !== 0 : true))
                .map((article) => (
                  <ArticleCard 
                    key={article.id} 
                    article={article} 
                    onClick={handleArticleClick} 
                  />
                ))}
              
              {filteredArticles.length === 0 && (
                <div className="py-32 text-center space-y-6 bg-[#0a0f1a] rounded-[40px] border border-white/5">
                  <div className="text-6xl grayscale opacity-50">🏟️</div>
                  <h3 className="text-2xl font-black text-white">Empty Stadium.</h3>
                  <p className="text-slate-500 font-medium max-w-xs mx-auto">Our reporters are currently chasing the next big {activeCategory} story.</p>
                  <button 
                    onClick={() => setActiveCategory('ALL')}
                    className="bg-slate-800 hover:bg-slate-700 text-white font-black px-8 py-3 rounded-xl text-xs uppercase tracking-widest transition-all"
                  >
                    Go Back Home
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default App;
