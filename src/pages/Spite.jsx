import React, { useState } from "react";
import Modal from "../components/Modal";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
  faTimes,
  faBackwardStep,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "../store/LanguageContextProvider";
import { translations } from "../data/translations";
import { photographers } from "../data/photographers";
import noviTravnikCover from "../assets/img/novi-travnik/DSC_1418.jpg";

const sortedUrls = (files) =>
  Object.entries(files)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, url]) => url);

const travnikImages = sortedUrls(
  import.meta.glob("../assets/img/travnik/*.jpg", { eager: true, as: "url" })
);
const noviTravnikImages = sortedUrls(
  import.meta.glob("../assets/img/novi-travnik/*.jpg", { eager: true, as: "url" })
);

// "id" je ključ za tekst (translations.spite) i autora (photographers)
const albums = [
  { id: "travnik", images: travnikImages, cover: travnikImages[0] },
  { id: "noviTravnik", images: noviTravnikImages, cover: noviTravnikCover },
];

function Spite() {
  const [openAlbum, setOpenAlbum] = useState(null);
  const [fullscreenIndex, setFullscreenIndex] = useState(null);
  const { language } = useLanguage();
  const { spite, galleryLabel, photosBy } = translations[language];
  const images = openAlbum?.images ?? [];

  const closeGallery = () => setOpenAlbum(null);
  const openFullscreen = (i) => setFullscreenIndex(i);
  const closeFullscreen = () => setFullscreenIndex(null);

  const prevImage = (e) => {
    e.stopPropagation();
    setFullscreenIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setFullscreenIndex((i) => (i === images.length - 1 ? 0 : i + 1));
  };

  return (
    <div className="flex flex-col h-screen bg-[#02021e]">

      {/* Back dugme */}
      <Link to="/" className="absolute top-4 left-4 text-white text-2xl z-50">
        <FontAwesomeIcon icon={faBackwardStep} />
      </Link>

      {/* Video */}
      <div className="h-1/2 w-full bg-black flex items-center justify-center">
        <div className="w-2/3 h-full">
          <iframe
            src="https://drive.google.com/file/d/1dQFAckJe8QKlnNQTOXVa1m66xea0IROz/preview"
            width="100%"
            height="100%"
            allow="autoplay"
            className="shadow-lg"
          />
        </div>
      </div>

      {/* Galerije thumbnail */}
      <div className="h-1/2 flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-8 p-4">
        {albums.map((album) => (
          <div
            key={album.id}
            className="relative w-full flex-1 min-h-0 lg:w-1/3 lg:flex-none cursor-pointer"
            onClick={() => setOpenAlbum(album)}
          >
            <img
              src={album.cover}
              alt={spite[album.id]}
              className="w-full h-full lg:h-auto rounded-lg shadow-md object-cover"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="bg-black bg-opacity-30 backdrop-blur-sm text-center px-4 py-2 rounded">
                <p className="text-white/60 uppercase tracking-widest text-base lg:text-2xl mb-1 font-light">
                  {galleryLabel}
                </p>
                <p className="text-white text-base lg:text-2xl font-semibold hover:text-red-900 transition duration-300 ease-in-out">
                  {spite[album.id]}
                </p>
                <p className="text-white/80 text-xs lg:text-sm mt-1">
                  {photosBy}: {photographers[album.id]}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal galerija */}
      <Modal isOpen={openAlbum !== null} onClose={closeGallery}>
        <h2 className="text-2xl font-semibold mb-1 text-center">{spite[openAlbum?.id]}</h2>
        <p className="text-sm text-white/70 mb-4 text-center">
          {photosBy}: {photographers[openAlbum?.id]}
        </p>
        <div className="max-h-[60vh] overflow-y-auto pr-2">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {images.map((src, idx) => (
              <img
                key={idx}
                src={src}
                alt={`Galerija ${idx + 1}`}
                onClick={() => openFullscreen(idx)}
                className="cursor-pointer w-full h-40 object-cover rounded-lg shadow-sm hover:scale-105 transition-transform duration-200"
              />
            ))}
          </div>
        </div>
      </Modal>

      {/* Fullscreen prikaz */}
      {fullscreenIndex !== null && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50"
          onClick={closeFullscreen}
        >
          <button
            onClick={closeFullscreen}
            className="absolute top-4 right-4 text-4xl z-50 text-red-500 hover:text-red-800"
          >
            <FontAwesomeIcon icon={faTimes} />
          </button>
          <button
            onClick={prevImage}
            className="absolute left-4 text-3xl z-50 text-red-500 hover:text-red-800"
          >
            <FontAwesomeIcon icon={faChevronLeft} />
          </button>
          <img
            src={images[fullscreenIndex]}
            alt="Fullscreen"
            className="max-w-full max-h-full object-contain"
          />
          <button
            onClick={nextImage}
            className="absolute right-4 text-3xl z-50 text-red-500 hover:text-red-800"
          >
            <FontAwesomeIcon icon={faChevronRight} />
          </button>
          <p className="absolute bottom-4 whitespace-nowrap left-1/2 -translate-x-1/2 bg-black/50 text-white/80 text-sm px-3 py-1 rounded">
            {photosBy}: {photographers[openAlbum?.id]}
          </p>
        </div>
      )}

    </div>
  );
}

export default Spite;