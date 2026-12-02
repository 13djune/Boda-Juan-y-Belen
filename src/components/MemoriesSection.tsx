import { useState, useRef, useEffect } from 'react';
import { X } from 'lucide-react';
import { WEDDING_INFO } from '../data/weddingData';
import { UploadedMemory } from '../types/wedding';
import { CoastalWaveOrnament } from './MarineFauna';

export function MemoriesSection() {
  const [memories, setMemories] = useState<UploadedMemory[]>([]);
  const [selectedPhoto, setSelectedPhoto] = useState<UploadedMemory | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selectedPhoto) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPhoto(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhoto]);

  const handleFilesUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newMemories: UploadedMemory[] = Array.from(files).map((file, idx) => ({
      id: `mem-${Date.now()}-${idx}`,
      url: URL.createObjectURL(file),
      name: file.name,
      timestamp: 'Añadida ahora',
    }));

    setMemories((prev) => [...newMemories, ...prev]);
    e.target.value = '';
  };

  return (
    <section
      id="recuerdos"
      aria-labelledby="memories-heading"
      className="w-full py-14 sm:py-20 px-5 sm:px-6 lg:px-8 border-b border-white/20"
    >
      <div className="w-full max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 id="memories-heading" className="fluid-section-title font-bold text-white">
            Álbum compartido de recuerdos
          </h2>
          <CoastalWaveOrnament className="w-24 h-4 mx-auto text-[#fde68a]" />
          <p className="text-base text-[#e0f2fe] leading-relaxed">
            Queremos recordar la boda también a través de vuestras fotos y vídeos espontáneos junto
            al mar. Puedes elegir imágenes desde tu móvil para verlas aquí o abrir directamente el
            álbum compartido de Google Fotos.
          </p>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={handleFilesUpload}
          className="sr-only"
          id="weddingPhotoUploadInput"
          aria-label="Seleccionar fotos desde tu dispositivo"
        />

        {/* Mobile-first buttons (48px+ touch targets, zero arrows) */}
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl bg-[#fbbf24] hover:bg-[#fcd34d] text-[#02101e] font-bold text-base cursor-pointer transition-colors"
          >
            Seleccionar fotos desde tu móvil
          </button>

          <a
            href={WEDDING_INFO.albumLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl bg-[#021222] hover:bg-[#062440] text-white border-2 border-white font-bold text-base inline-flex items-center justify-center text-center transition-colors"
            aria-label="Abrir el álbum compartido en Google Fotos (se abre en una pestaña nueva)"
          >
            Abrir álbum en Google Fotos
          </a>
        </div>

        {/* Uploaded Photos Preview */}
        {memories.length === 0 ? (
          <p className="text-sm sm:text-base text-[#e0f2fe] text-center pt-2 max-w-xl mx-auto">
            Todavía no has seleccionado ninguna foto en esta sesión. Las imágenes que elijas desde
            tu dispositivo aparecerán aquí para que puedas verlas en grande.
          </p>
        ) : (
          <div className="space-y-4 pt-4 border-t border-white/20">
            <h3 className="text-base font-bold text-[#fde68a]">
              Fotos seleccionadas en esta sesión ({memories.length})
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {memories.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setSelectedPhoto(photo)}
                  aria-label={`Ampliar la fotografía ${photo.name}`}
                  className="group relative aspect-square rounded-xl overflow-hidden bg-[#021222] border-2 border-white/25 hover:border-[#fde047] cursor-pointer text-left"
                >
                  <img
                    src={photo.url}
                    alt={photo.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-[#010914]/90 px-2.5 py-1.5 text-xs font-semibold text-white truncate">
                    {photo.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Accessible Preview Dialog */}
        {selectedPhoto && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="photo-dialog-title"
            className="fixed inset-0 z-50 bg-[#010914]/95 flex items-center justify-center p-4"
            onClick={() => setSelectedPhoto(null)}
          >
            <div
              className="relative max-w-xl w-full bg-[#041d36] rounded-2xl overflow-hidden border-2 border-white/30 p-4 sm:p-5 space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4">
                <h3
                  id="photo-dialog-title"
                  className="text-base font-bold text-white truncate"
                >
                  {selectedPhoto.name}
                </h3>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setSelectedPhoto(null)}
                  className="min-h-[44px] min-w-[44px] rounded-xl bg-[#021222] hover:bg-[#062440] text-white border-2 border-white inline-flex items-center justify-center cursor-pointer shrink-0"
                  aria-label="Cerrar vista ampliada"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="w-full max-h-[70vh] rounded-xl overflow-hidden bg-[#010914] flex items-center justify-center">
                <img
                  src={selectedPhoto.url}
                  alt={selectedPhoto.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[70vh] object-contain"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
