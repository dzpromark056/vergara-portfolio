import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';

export default function DesignPosterGallery() {
  const [allDesigns, setAllDesigns] = useState([]);
  const [isLoadingImages, setIsLoadingImages] = useState(true);
  const [imagesPerPage] = useState(10); // Load 20 images at a time
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch all images from /public/posters/ directory
  useEffect(() => {
  const loadImages = async () => {
    try {
      setIsLoadingImages(true);

      const response = await fetch("posters-manifest.json");

      if (!response.ok) {
        throw new Error("manifest.json not found");
      }

      const manifest = await response.json();

      const designs = manifest.images.map((filename, index) => ({
        id: index + 1,
        title: filename.replace(/\.[^/.]+$/, ""),
        category: [
          "Poster",
          "Flyer",
          "Banner",
          "Social Media",
          "Album Art",
        ][index % 5],
        image: `/posters/${filename}`,
        filename,
        uploadDate: new Date(
          Date.now() -
            Math.random() * 90 * 24 * 60 * 60 * 1000
        ).toLocaleDateString(),
      }));

      designs.sort((a, b) =>
        a.filename.localeCompare(
          b.filename,
          undefined,
          { numeric: true }
        )
      );

      console.log(`Loaded ${designs.length} images from manifest`);

      setAllDesigns(designs);
    } catch (error) {
      console.error("Error loading images:", error);
    } finally {
      setIsLoadingImages(false);
    }
  };

  loadImages();
}, []);

  // State
  const [selectedId, setSelectedId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [loadedImages, setLoadedImages] = useState(new Set());

  // Get unique categories
  const categories = ['All', ...new Set(allDesigns.map(d => d.category))];

  // Filter and sort designs
  const filteredDesigns = useMemo(() => {
    let results = allDesigns;

    if (searchQuery.trim()) {
      results = results.filter(d =>
        d.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory !== 'All') {
      results = results.filter(d => d.category === selectedCategory);
    }

    if (sortBy === 'newest') {
      results.sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate));
    } else if (sortBy === 'oldest') {
      results.sort((a, b) => new Date(a.uploadDate) - new Date(b.uploadDate));
    } else if (sortBy === 'alphabetical') {
      results.sort((a, b) => a.title.localeCompare(b.title));
    }

    return results;
  }, [allDesigns, searchQuery, selectedCategory, sortBy]);

  // Pagination
  const totalPages = Math.ceil(filteredDesigns.length / imagesPerPage);
  const paginatedDesigns = useMemo(() => {
    const startIdx = (currentPage - 1) * imagesPerPage;
    return filteredDesigns.slice(startIdx, startIdx + imagesPerPage);
  }, [filteredDesigns, currentPage, imagesPerPage]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, sortBy]);

  const selectedDesign = allDesigns.find(d => d.id === selectedId);
  const currentIndex = filteredDesigns.findIndex(d => d.id === selectedId);

  const goToPrevious = useCallback(() => {
    if (currentIndex > 0) {
      setSelectedId(filteredDesigns[currentIndex - 1].id);
    }
  }, [currentIndex, filteredDesigns]);

  const goToNext = useCallback(() => {
    if (currentIndex < filteredDesigns.length - 1) {
      setSelectedId(filteredDesigns[currentIndex + 1].id);
    }
  }, [currentIndex, filteredDesigns]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedId) return;

      if (e.key === 'Escape') {
        setSelectedId(null);
      } else if (e.key === 'ArrowRight') {
        goToNext();
      } else if (e.key === 'ArrowLeft') {
        goToPrevious();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedId, goToNext, goToPrevious]);

  // Handle image load
  const handleImageLoad = (id) => {
    setLoadedImages(prev => new Set([...prev, id]));
  };

  // Show loading state
  if (isLoadingImages) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block">
            <div className="w-12 h-12 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin" />
          </div>
          <p className="text-slate-400 mt-4">Loading poster images...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-lg border-b border-purple-500/10 py-6 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-6">Design Posters</h1>

          {/* Search Bar */}
          <div className="mb-6">
            <input
              type="text"
              placeholder="Search designs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 bg-slate-800/50 border border-purple-500/20 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/20 transition-all duration-200"
            />
          </div>

          {/* Filters and Sort */}
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    selectedCategory === cat
                      ? 'bg-purple-500 text-white'
                      : 'bg-slate-800/50 text-slate-300 border border-purple-500/20 hover:border-purple-500/40'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <label className="text-sm text-slate-400">Sort:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 bg-slate-800/50 border border-purple-500/20 rounded-lg text-white text-sm focus:outline-none focus:border-purple-500/60 transition-all duration-200"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="alphabetical">A to Z</option>
              </select>
            </div>

            {/* Results Counter */}
            <div className="text-sm text-slate-400">
              {filteredDesigns.length} designs
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="px-6 py-12">
        <div className="max-w-7xl mx-auto">
          {allDesigns.length === 0 ? (
            <div className="flex items-center justify-center h-96">
              <div className="text-center">
                <p className="text-xl text-slate-400 mb-2">No images found</p>
                <p className="text-sm text-slate-500">Add images to /public/posters/ directory</p>
              </div>
            </div>
          ) : filteredDesigns.length > 0 ? (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 auto-rows-max">
                {paginatedDesigns.map((design) => {
                  const isLoaded = loadedImages.has(design.id);
                  return (
                    <LazyImageCard
                      key={design.id}
                      design={design}
                      isLoaded={isLoaded}
                      onImageLoad={() => handleImageLoad(design.id)}
                      onSelect={() => setSelectedId(design.id)}
                    />
                  );
                })}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-4 mt-12">
                  <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 rounded-lg bg-slate-800/50 border border-purple-500/20 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:border-purple-500/40 transition-all duration-200"
                  >
                    ← Previous
                  </button>
                  
                  <div className="flex items-center gap-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`w-10 h-10 rounded-lg text-sm font-medium transition-all duration-200 ${
                          currentPage === page
                            ? 'bg-purple-500 text-white'
                            : 'bg-slate-800/50 text-slate-300 border border-purple-500/20 hover:border-purple-500/40'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 rounded-lg bg-slate-800/50 border border-purple-500/20 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:border-purple-500/40 transition-all duration-200"
                  >
                    Next →
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="flex items-center justify-center h-96">
              <div className="text-center">
                <p className="text-xl text-slate-400 mb-2">No designs match your filter</p>
                <p className="text-sm text-slate-500">Try adjusting your search or filters</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modal - Full Screen Viewer */}
      {selectedDesign && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md transition-opacity duration-200"
          onClick={() => setSelectedId(null)}
        >
          <div
            className="relative w-full h-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedId(null)}
              className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-slate-800/80 border border-purple-500/30 text-white hover:bg-slate-700 transition-all duration-200 flex items-center justify-center"
              title="Close (ESC)"
            >
              <span className="text-xl">✕</span>
            </button>

            {/* Image Container */}
            <div className="relative max-w-6xl max-h-[90vh] w-full aspect-auto flex items-center justify-center">
              <img 
                src={selectedDesign.image}
                alt={selectedDesign.title}
                className="w-full h-full object-contain rounded-2xl"
                decoding="async"
                onError={(e) => {
                  console.error(`Failed to load modal image: ${selectedDesign.image}`);
                }}
              />
            </div>

            {/* Info Card */}
            <div className="absolute bottom-6 left-6 right-6 bg-slate-900/90 backdrop-blur-xl border border-purple-500/20 rounded-xl p-4 flex items-center justify-between max-w-sm">
              <div>
                <h3 className="text-white font-semibold text-sm">{selectedDesign.filename}</h3>
                <p className="text-xs text-slate-400 mt-1">{selectedDesign.category}</p>
              </div>
              <div className="text-center text-xs text-slate-400 bg-slate-800/50 px-3 py-2 rounded-lg">
                {currentIndex + 1} / {filteredDesigns.length}
              </div>
            </div>

            {/* Navigation Buttons */}
            {currentIndex > 0 && (
              <button
                onClick={goToPrevious}
                className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-slate-800/60 border border-purple-500/30 text-white hover:bg-slate-700 hover:border-purple-500/60 transition-all duration-200 flex items-center justify-center group"
                title="Previous (← arrow key)"
              >
                <span className="text-xl group-hover:-translate-x-1 transition-transform duration-200">←</span>
              </button>
            )}

            {currentIndex < filteredDesigns.length - 1 && (
              <button
                onClick={goToNext}
                className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-slate-800/60 border border-purple-500/30 text-white hover:bg-slate-700 hover:border-purple-500/60 transition-all duration-200 flex items-center justify-center group"
                title="Next (→ arrow key)"
              >
                <span className="text-xl group-hover:translate-x-1 transition-transform duration-200">→</span>
              </button>
            )}

            {/* Keyboard Hint */}
            <div className="absolute bottom-24 text-center text-xs text-slate-500 hidden lg:block">
              <p>← → to navigate • ESC to close</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Lazy Load Image Card Component
function LazyImageCard({ design, isLoaded, onImageLoad, onSelect }) {
  const imgRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => {
      if (imgRef.current) {
        observer.unobserve(imgRef.current);
      }
    };
  }, []);

  return (
    <button
      ref={imgRef}
      onClick={onSelect}
      className="group relative aspect-square rounded-lg overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/20 active:scale-95"
    >
      {/* Placeholder Skeleton */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-700 to-slate-800 animate-pulse" />
      )}

      {/* Lazy Loaded Image */}
      {inView && (
        <img 
          src={design.image}
          alt={design.title}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          loading="lazy"
          decoding="async"
          onLoad={onImageLoad}
          onError={(e) => {
            console.error(`Failed to load: ${design.image}`);
            e.target.style.display = 'none';
          }}
        />
      )}

      {/* Fallback if image fails to load */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-blue-900/30 to-slate-900 flex items-center justify-center border border-purple-500/20">
        <div className="text-center">
          <span className="text-xs text-slate-400">{design.filename}</span>
        </div>
      </div>

      {/* Overlay on Hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Glow Effect */}
      <div className="absolute -inset-full rounded-full bg-gradient-to-br from-purple-500/20 to-blue-500/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Title on Hover */}
      <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-slate-950 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <p className="text-xs font-semibold text-white line-clamp-2">
          {design.title}
        </p>
        <p className="text-xs text-purple-300">{design.category}</p>
      </div>

      {/* Border Glow */}
      <div className="absolute inset-0 rounded-lg border border-transparent bg-gradient-to-r from-purple-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </button>
  );
}