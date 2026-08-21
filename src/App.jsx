import { useEffect, useMemo, useState } from "react";

import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import Gallery from "./components/Gallery";
import Lightbox from "./components/Lightbox";

import images from "./data/images";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredImages = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return images.filter((image) => {
      const matchesCategory =
        activeCategory === "All" ||
        image.category === activeCategory;

      const matchesSearch =
        !searchText ||
        image.title.toLowerCase().includes(searchText) ||
        image.category.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const currentIndex = selectedImage
    ? filteredImages.findIndex(
        (image) => image.id === selectedImage.id
      )
    : -1;

  const nextImage = () => {
    if (filteredImages.length === 0) return;

    const nextIndex =
      (currentIndex + 1) % filteredImages.length;

    setSelectedImage(filteredImages[nextIndex]);
  };

  const previousImage = () => {
    if (filteredImages.length === 0) return;

    const previousIndex =
      (currentIndex - 1 + filteredImages.length) %
      filteredImages.length;

    setSelectedImage(filteredImages[previousIndex]);
  };

  useEffect(() => {
    const handleKeyboard = (event) => {
      if (!selectedImage) return;

      if (event.key === "Escape") {
        setSelectedImage(null);
      }

      if (event.key === "ArrowRight") {
        nextImage();
      }

      if (event.key === "ArrowLeft") {
        previousImage();
      }
    };

    window.addEventListener("keydown", handleKeyboard);

    return () => {
      window.removeEventListener("keydown", handleKeyboard);
    };
  }, [selectedImage, currentIndex, filteredImages]);

  useEffect(() => {
    document.body.className = darkMode ? "dark-mode" : "";
  }, [darkMode]);

  useEffect(() => {
    if (!selectedImage) return;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  useEffect(() => {
    if (
      selectedImage &&
      !filteredImages.some(
        (image) => image.id === selectedImage.id
      )
    ) {
      setSelectedImage(null);
    }
  }, [filteredImages, selectedImage]);

  return (
    <div className="app">
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <main className="main-content">
        <FilterBar
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          search={search}
          setSearch={setSearch}
        />

        <div className="gallery-header">
          <div>
            <span className="section-label">
              EXPLORE
            </span>

            <h2>Our Collection</h2>
          </div>

          <span className="image-count">
            {filteredImages.length}{" "}
            {filteredImages.length === 1
              ? "image"
              : "images"}
          </span>
        </div>

        <Gallery
          images={filteredImages}
          onImageClick={setSelectedImage}
        />
      </main>

      <footer>
        <div className="footer-content">
          <div className="footer-brand">
            <span>✦</span>
            Vista Gallery
          </div>

          <p>
            A modern responsive image gallery built
            with React & Vite.
          </p>

          <span className="footer-copy">
            © {new Date().getFullYear()} Vista Gallery
          </span>
        </div>
      </footer>

      <Lightbox
        image={selectedImage}
        currentIndex={currentIndex}
        totalImages={filteredImages.length}
        onClose={() => setSelectedImage(null)}
        onNext={nextImage}
        onPrevious={previousImage}
      />
    </div>
  );
}

export default App;