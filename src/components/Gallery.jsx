function Gallery({ images, onImageClick }) {
  if (images.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">⌕</div>
        <h2>No images found</h2>
        <p>Try another search or category.</p>
      </div>
    );
  }

  return (
    <div className="gallery-grid">
      {images.map((image) => (
        <article
          className="gallery-card"
          key={image.id}
          onClick={() => onImageClick(image)}
        >
          <img
            src={`${image.url}?auto=format&fit=crop&w=1000&q=85`}
            alt={image.title}
            loading="lazy"
          />

          <div className="image-overlay">
            <div className="image-info">
              <span>{image.category}</span>
              <h3>{image.title}</h3>
            </div>

            <button
              className="view-button"
              aria-label={`View ${image.title}`}
              onClick={(event) => {
                event.stopPropagation();
                onImageClick(image);
              }}
            >
              ↗
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default Gallery;