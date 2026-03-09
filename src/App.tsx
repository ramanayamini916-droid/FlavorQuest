import React, { useState, useMemo, useEffect } from 'react';
import { Search, Clock, Users, ChevronRight, X, Filter, ChefHat, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { recipes } from './data/recipes';
import { Recipe } from './types';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('flavorquest_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('flavorquest_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const categories = ['All', 'Favorites', 'Breakfast', 'Lunch', 'Dinner', 'Dessert'];

  const toggleFavorite = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
    );
  };

  const filteredRecipes = useMemo(() => {
    return recipes.filter((recipe) => {
      const matchesSearch = recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          recipe.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      let matchesCategory = false;
      if (selectedCategory === 'All') {
        matchesCategory = true;
      } else if (selectedCategory === 'Favorites') {
        matchesCategory = favorites.includes(recipe.id);
      } else {
        matchesCategory = recipe.category === selectedCategory;
      }

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory, favorites]);

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] font-sans selection:bg-emerald-100">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
              <ChefHat size={24} />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-emerald-900 hidden sm:block">FlavorQuest</h1>
          </div>

          <div className="flex-1 max-w-md mx-4 sm:mx-8">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-emerald-500 transition-colors" size={18} />
              <input
                type="text"
                placeholder="Search recipes, ingredients..."
                className="w-full bg-gray-100 border-transparent focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 rounded-2xl py-2.5 pl-10 pr-4 transition-all outline-none text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <button 
              onClick={() => setSelectedCategory('Favorites')}
              className="hover:text-emerald-600 transition-colors flex items-center gap-1.5"
            >
              <Heart size={16} className={favorites.length > 0 ? 'fill-emerald-600 text-emerald-600' : ''} />
              Favorites ({favorites.length})
            </button>
            <button className="bg-emerald-600 text-white px-5 py-2 rounded-xl hover:bg-emerald-700 transition-all shadow-md shadow-emerald-100">
              Sign In
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <section className="mb-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative h-[300px] rounded-[32px] overflow-hidden bg-emerald-900 flex items-center px-8 sm:px-16"
          >
            <div className="absolute inset-0 opacity-40">
              <img 
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1920" 
                alt="Hero background" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 to-transparent" />
            </div>
            <div className="relative z-10 max-w-lg">
              <span className="inline-block px-3 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-bold tracking-widest uppercase rounded-full mb-4">
                Featured Collection
              </span>
              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 leading-tight">
                Discover the joy of cooking at home.
              </h2>
              <p className="text-emerald-100/80 text-lg mb-8">
                Explore over 1,000+ hand-picked recipes from world-class chefs.
              </p>
            </div>
          </motion.div>
        </section>

        {/* Filters */}
        <section className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2.5 rounded-2xl text-sm font-medium whitespace-nowrap transition-all flex items-center gap-2 ${
                  selectedCategory === category
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200'
                    : 'bg-white border border-black/5 text-gray-600 hover:border-emerald-200 hover:text-emerald-600'
                }`}
              >
                {category === 'Favorites' && <Heart size={14} className={selectedCategory === 'Favorites' ? 'fill-white' : ''} />}
                {category}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
            <Filter size={16} />
            <span>{filteredRecipes.length} recipes found</span>
          </div>
        </section>

        {/* Recipe Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredRecipes.map((recipe, index) => (
              <motion.div
                layout
                key={recipe.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                onClick={() => setSelectedRecipe(recipe)}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/3] rounded-[24px] overflow-hidden mb-4 shadow-sm group-hover:shadow-xl transition-all duration-500">
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-emerald-900 text-[10px] font-bold uppercase tracking-wider rounded-lg shadow-sm">
                      {recipe.category}
                    </span>
                  </div>
                  <button
                    onClick={(e) => toggleFavorite(e, recipe.id)}
                    className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-900 shadow-lg hover:bg-white transition-all hover:scale-110 z-10"
                  >
                    <Heart size={18} className={favorites.includes(recipe.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'} />
                  </button>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                    <span className="text-white font-medium flex items-center gap-2">
                      View Recipe <ChevronRight size={16} />
                    </span>
                  </div>
                </div>
                <div className="px-2">
                  <div className="flex items-center gap-4 text-[11px] font-bold text-emerald-600 uppercase tracking-widest mb-2">
                    <span className="flex items-center gap-1"><Clock size={12} /> {recipe.time}</span>
                    <span className="flex items-center gap-1"><Users size={12} /> {recipe.servings} Servings</span>
                    <span className="ml-auto px-2 py-0.5 bg-emerald-50 rounded text-emerald-700">{recipe.difficulty}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-emerald-600 transition-colors line-clamp-1">{recipe.title}</h3>
                  <p className="text-gray-500 text-sm line-clamp-2 mt-1 leading-relaxed">{recipe.description}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </section>

        {filteredRecipes.length === 0 && (
          <div className="py-20 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
              <Search size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900">No recipes found</h3>
            <p className="text-gray-500 mt-2">Try adjusting your search or filters to find what you're looking for.</p>
            <button 
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="mt-6 text-emerald-600 font-bold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </main>

      {/* Recipe Detail Modal */}
      <AnimatePresence>
        {selectedRecipe && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedRecipe(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-[32px] shadow-2xl overflow-hidden flex flex-col md:flex-row"
            >
              <button
                onClick={() => setSelectedRecipe(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-900 shadow-lg hover:bg-white transition-colors"
              >
                <X size={20} />
              </button>

              <div className="w-full md:w-1/2 h-64 md:h-auto overflow-hidden">
                <img
                  src={selectedRecipe.image}
                  alt={selectedRecipe.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="flex-1 overflow-y-auto custom-scrollbar relative">
                {/* Sticky Header */}
                <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-gray-100 px-8 py-5 flex items-center justify-between md:pr-16">
                  <div className="flex flex-col min-w-0">
                    <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-0.5">{selectedRecipe.category}</span>
                    <h2 className="text-xl font-bold text-gray-900 truncate">{selectedRecipe.title}</h2>
                  </div>
                  <button 
                    onClick={(e) => toggleFavorite(e, selectedRecipe.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm transition-all shadow-sm ${
                      favorites.includes(selectedRecipe.id)
                        ? 'bg-red-50 text-red-600 border border-red-100'
                        : 'bg-white text-gray-600 border border-gray-200 hover:border-emerald-200 hover:text-emerald-600'
                    }`}
                  >
                    <Heart size={16} className={favorites.includes(selectedRecipe.id) ? 'fill-red-500' : ''} />
                    <span>{favorites.includes(selectedRecipe.id) ? 'Saved' : 'Save'}</span>
                  </button>
                </div>

                <div className="p-8 sm:p-10">
                  <div className="flex items-center gap-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-6">
                    <span className="flex items-center gap-1"><Clock size={14} className="text-emerald-500" /> {selectedRecipe.time}</span>
                    <span className="flex items-center gap-1"><Users size={14} className="text-emerald-500" /> {selectedRecipe.servings} Servings</span>
                    <span className="ml-auto px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-lg">{selectedRecipe.difficulty}</span>
                  </div>

                  <p className="text-gray-600 mb-10 text-lg leading-relaxed italic border-l-4 border-emerald-100 pl-6">
                    "{selectedRecipe.description}"
                  </p>

                  <div className="space-y-12">
                    <section>
                      <h4 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-3">
                        <span className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-100">
                          <ChefHat size={18} />
                        </span>
                        Ingredients
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                        {selectedRecipe.ingredients.map((ingredient, i) => (
                          <label key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-emerald-50/50 transition-colors cursor-pointer group">
                            <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500" />
                            <span className="text-gray-600 text-sm group-has-[:checked]:line-through group-has-[:checked]:text-gray-400 transition-all">
                              {ingredient}
                            </span>
                          </label>
                        ))}
                      </div>
                    </section>

                    {/* Visual Divider */}
                    <div className="relative py-4">
                      <div className="absolute inset-0 flex items-center" aria-hidden="true">
                        <div className="w-full border-t border-gray-100"></div>
                      </div>
                      <div className="relative flex justify-center">
                        <span className="bg-white px-4 text-xs font-bold text-gray-300 uppercase tracking-widest">Cooking Steps</span>
                      </div>
                    </div>

                    <section>
                      <h4 className="text-lg font-bold text-gray-900 mb-8 flex items-center gap-3">
                        <span className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-100">
                          <ChevronRight size={18} />
                        </span>
                        Instructions
                      </h4>
                      <div className="space-y-8">
                        {selectedRecipe.instructions.map((step, i) => (
                          <div key={i} className="relative pl-12 group">
                            <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center text-sm font-bold border-2 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600 transition-all duration-300">
                              {i + 1}
                            </div>
                            {i !== selectedRecipe.instructions.length - 1 && (
                              <div className="absolute left-4 top-8 w-0.5 h-full bg-emerald-50 -ml-[1px]" />
                            )}
                            <p className="text-gray-600 text-sm leading-relaxed pt-1 group-hover:text-gray-900 transition-colors">
                              {step}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>

                  <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center gap-4">
                    <button className="w-full sm:flex-1 bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-100 flex items-center justify-center gap-2">
                      Print Full Recipe
                    </button>
                    <button 
                      onClick={() => setSelectedRecipe(null)}
                      className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-gray-500 hover:bg-gray-50 transition-all"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <footer className="bg-white border-t border-black/5 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white">
              <ChefHat size={18} />
            </div>
            <span className="text-xl font-bold text-emerald-900">FlavorQuest</span>
          </div>
          <p className="text-gray-500 text-sm max-w-md mx-auto mb-8">
            Your daily companion for culinary inspiration. Discover, cook, and share the best recipes from around the world.
          </p>
          <div className="flex justify-center gap-8 text-sm font-medium text-gray-400">
            <a href="#" className="hover:text-emerald-600 transition-colors">About</a>
            <a href="#" className="hover:text-emerald-600 transition-colors">Recipes</a>
            <a href="#" className="hover:text-emerald-600 transition-colors">Contact</a>
            <a href="#" className="hover:text-emerald-600 transition-colors">Privacy</a>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-50 text-gray-400 text-xs">
            © 2024 FlavorQuest. All rights reserved.
          </div>
        </div>
      </footer>

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #E5E7EB;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #D1D5DB;
        }
      `}</style>
    </div>
  );
}
