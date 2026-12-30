'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption?: string;
}

export interface GalleryGroup {
  id: string;
  tag: string;
  title: string;
  desc: string;
  externalLink?: { href: string; label: string };
  images: GalleryPhoto[];
}

interface GalleryExplorerProps {
  groups: GalleryGroup[];
}

interface ActiveLightbox {
  groupIndex: number;
  photoIndex: number;
}

export const GalleryExplorer: React.FC<GalleryExplorerProps> = ({ groups }) => {
  const tags = ['All', ...Array.from(new Set(groups.map((g) => g.tag)))];
  const [activeTag, setActiveTag] = useState('All');
  const [lightbox, setLightbox] = useState<ActiveLightbox | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  const filteredGroups =
    activeTag === 'All' ? groups : groups.filter((g) => g.tag === activeTag);

  const activeGroup = lightbox ? filteredGroups[lightbox.groupIndex] : null;
  const activePhoto =
    activeGroup && lightbox ? activeGroup.images[lightbox.photoIndex] : null;

  const isLightboxOpen = Boolean(activeGroup && activePhoto && lightbox);

  const closeLightbox = useCallback(() => {
    setLightbox(null);
    const trigger = lastTriggerRef.current;
    lastTriggerRef.current = null;
    if (trigger && trigger.isConnected) {
      requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  useEffect(() => {
    if (!isLightboxOpen || !activeGroup) return;

    document.body.classList.add('stop-scrolling');
    closeBtnRef.current?.focus();

    const total = activeGroup.images.length;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight' && total > 0) {
        setLightbox((prev) =>
          prev ? { ...prev, photoIndex: (prev.photoIndex + 1) % total } : null
        );
      } else if (e.key === 'ArrowLeft' && total > 0) {
        setLightbox((prev) =>
          prev ? { ...prev, photoIndex: (prev.photoIndex - 1 + total) % total } : null
        );
      } else if (e.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('stop-scrolling');
    };
  }, [isLightboxOpen, activeGroup, closeLightbox]);

  const handleTagChange = (tag: string) => {
    setActiveTag(tag);
    setLightbox(null);
  };

  return (
    <div className="max-w-6xl mx-auto px-6">
      <div className="filter-bar" role="tablist" aria-label="Filter gallery by category">
        {tags.map((tag) => {
          const isActive = activeTag === tag;
          const tagCount =
            tag === 'All' ? groups.length : groups.filter((g) => g.tag === tag).length;
          return (
            <button
              key={tag}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleTagChange(tag)}
              className={`filter-pill ${tag === 'All' ? 'filter-pill-all' : ''} ${isActive ? 'filter-pill-active' : ''}`}
            >
              {tag} ({tagCount})
            </button>
          );
        })}
      </div>

      <p className="text-center font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-white mb-6 sm:mb-8" aria-live="polite">
        Showing {filteredGroups.length} of {groups.length} collections
      </p>

      {filteredGroups.length === 0 ? (
        <div className="border border-white bg-black p-12 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-white mb-6">
            No photos found in this category.
          </p>
          <button
            type="button"
            onClick={() => handleTagChange('All')}
            className="btn btn-sm"
          >
            <div className="hover" />
            <span>Show All Collections</span>
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-8">
          {filteredGroups.map((group, groupIndex) => {
            const count = group.images.length;
            const gridCols =
              count === 1
                ? 'grid-cols-1 max-w-2xl'
                : count === 2
                  ? 'grid-cols-1 sm:grid-cols-2'
                  : count === 4
                    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                    : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

            return (
              <section
                key={group.id}
                className="border border-white bg-black p-5 sm:p-6 md:p-8"
              >
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white pb-5 mb-6">
                  <div className="max-w-3xl">
                    <div className="font-mono text-[11px] tracking-[0.25em] uppercase text-white mb-2">
                      {group.tag}
                    </div>
                    <h2 className="text-xl md:text-3xl font-bold uppercase tracking-wide text-white mb-2 [text-wrap:balance]">
                      {group.title}
                    </h2>
                    <p className="text-xs md:text-sm text-white leading-relaxed [text-wrap:pretty]">
                      {group.desc}
                    </p>
                  </div>
                  <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
                    {count > 1 && (
                      <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-white">
                        {count} Photos
                      </span>
                    )}
                    {group.externalLink && (
                      <a
                        href={group.externalLink.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm"
                      >
                        <div className="hover" />
                        <span>{group.externalLink.label}</span>
                      </a>
                    )}
                  </div>
                </div>

                <div className={`grid ${gridCols} gap-4`}>
                  {group.images.map((photo, photoIndex) => (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={(e) => {
                        lastTriggerRef.current = e.currentTarget;
                        setLightbox({ groupIndex, photoIndex });
                      }}
                      aria-label={`Open ${photo.caption || group.title}`}
                      className="group relative border border-white bg-black overflow-hidden cursor-pointer p-0 block w-full text-left"
                    >
                      <div className="relative w-full aspect-[4/3] bg-black overflow-hidden">
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          loading={groupIndex === 0 && photoIndex === 0 ? 'eager' : undefined}
                          sizes={
                            count === 1
                              ? '(max-width: 768px) 100vw, 672px'
                              : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
                          }
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {activeGroup && activePhoto && lightbox && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeGroup.title}
          onClick={closeLightbox}
        >
          <div ref={panelRef} className="lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <button
              ref={closeBtnRef}
              type="button"
              className="lightbox-close"
              onClick={closeLightbox}
              aria-label="Close image preview"
            >
              &times;
            </button>
            <div className="lightbox-img-wrap">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="90vw"
                style={{ objectFit: 'contain' }}
              />
            </div>
            <div className="gallery-content">
              <div className="flex items-center justify-between gap-4 mb-1">
                <div className="gallery-tag">{activeGroup.tag}</div>
                {activeGroup.images.length > 1 && (
                  <div className="flex items-center gap-3 font-mono text-xs text-white">
                    <button
                      type="button"
                      className="border border-white min-w-[40px] min-h-[40px] inline-flex items-center justify-center hover:bg-white hover:text-black cursor-pointer transition-colors"
                      onClick={() =>
                        setLightbox((prev) =>
                          prev
                            ? {
                                ...prev,
                                photoIndex:
                                  (prev.photoIndex - 1 + activeGroup.images.length) %
                                  activeGroup.images.length,
                              }
                            : null
                        )
                      }
                      aria-label="Previous photo"
                    >
                      &larr;
                    </button>
                    <span className="tabular-nums">
                      {lightbox.photoIndex + 1} / {activeGroup.images.length}
                    </span>
                    <button
                      type="button"
                      className="border border-white min-w-[40px] min-h-[40px] inline-flex items-center justify-center hover:bg-white hover:text-black cursor-pointer transition-colors"
                      onClick={() =>
                        setLightbox((prev) =>
                          prev
                            ? {
                                ...prev,
                                photoIndex:
                                  (prev.photoIndex + 1) % activeGroup.images.length,
                              }
                            : null
                        )
                      }
                      aria-label="Next photo"
                    >
                      &rarr;
                    </button>
                  </div>
                )}
              </div>
              <h4 className="gallery-title">{activeGroup.title}</h4>
              <p className="gallery-desc">{activePhoto.caption || activeGroup.desc}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
