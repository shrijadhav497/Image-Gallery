function Lightbox({
  image,
  currentIndex,
  totalImages,
  onClose,
  onNext,
  onPrevious,
}) {
  if (!image) return null;

  const handleDownload = async () => {
    try {
      const response = await fetch(
        `${image.url}?auto=format&fit=max&w=1800&q=90`
      );

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = `${image.title
        .toLowerCase()
        .replace(/\s+/g, "-")}.jpg`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      URL.revokeObjectURL(url);
    } catch (error) {
      window.open(image.url, "_blank");
    }
  };

  return (
    <div
      className="lightbox"
      onClick={onClose}
    >
      <button
        className="lightbox-close"
        onClick={onClose}
        aria-label="Close image"
      >
        ×
      </button>

      <button
        className="lightbox-arrow lightbox-left"
        onClick={(event) => {
          event.stopPropagation();
          onPrevious();
        }}
        aria-label="Previous image"
      >
        ‹
      </button>

      <div
        className="lightbox-content"
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={`${image.url}?auto=format&fit=max&w=1800&q=90`}
          alt={image.title}
        />

        <div className="lightbox-info">
          <div>
            <span>{image.category}</span>
            <h2>{image.title}</h2>
          </div>

          <div className="lightbox-actions">
            <span className="counter">
              {currentIndex + 1} / {totalImages}
            </span>

            <button
              className="download-button"
              onClick={handleDownload}
            >
              ↓ Download
            </button>
          </div>
        </div>
      </div>

      <button
        className="lightbox-arrow lightbox-right"
        onClick={(event) => {
          event.stopPropagation();
          onNext();
        }}
        aria-label="Next image"
      >
        ›
      </button>
    </div>
  );
}

export default Lightbox;