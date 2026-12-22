import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos and videos from Tarimbia Construction projects.",
};

const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"]);
const VIDEO_EXT = new Set([".mp4", ".webm", ".mov"]);

type MediaItem = { name: string; src: string; type: "image" | "video" };

const CAPTIONS: Record<string, string> = {
  "photo-01.jpg": "Finished bungalow with a brown metal roof",
  "photo-02.jpg": "Front view of the finished bungalow",
  "photo-03.jpg": "Two-storey building during finishing works",
  "photo-04.jpg": "Plastering and painting under way on a two-storey building",
  "photo-05.jpg": "Two-storey house with a glass balcony",
  "photo-06.jpg": "Two-storey commercial building, plastering stage",
  "photo-07.jpg": "Roadside view of a two-storey commercial building",
  "photo-08.jpg": "Concrete frame of a two-storey building, side view",
  "photo-09.jpg": "Slab formwork and reinforcement on a roadside building",
  "photo-10.jpg": "Roof slab formwork with the site team on top",
  "photo-11.jpg": "Roadside view of the two-storey commercial building",
  "photo-12.jpg": "Multi-storey reinforced concrete frame",
  "photo-13.jpg": "Plastering of a two-storey building's front",
  "photo-14.jpg": "Pouring a concrete slab over reinforcement mesh",
  "photo-15.jpg": "Site team placing concrete on a slab",
  "photo-16.jpg": "Foundation beams and column starter bars",
  "photo-17.jpg": "Cement and column starter bars on a cast slab",
  "photo-18.jpg": "Casting a slab beside the column starters",
  "photo-19.jpg": "Concrete blocks laid out to cure",
  "photo-20.jpg": "Columns and slab edge on a building site",
};

const VIDEO_CAPTIONS: Record<string, string> = {
  "video-01.mp4": "Foundation trenches and beams ready for the next stage",
  "video-02.mp4": "Close look at foundation beams and starter bars",
  "video-03.mp4": "Workers laying out the foundation of a new building",
  "video-04.mp4": "Foundation blockwork and beams across the site",
  "video-05.mp4": "Walk through the site past concrete columns and stacked blocks",
  "video-06.mp4": "Sandcrete block boundary wall between concrete columns",
};

function getMedia(): MediaItem[] {
  const dir = path.join(process.cwd(), "public", "gallery");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .sort()
    .flatMap((name): MediaItem[] => {
      const ext = path.extname(name).toLowerCase();
      const src = `/gallery/${encodeURIComponent(name)}`;
      if (IMAGE_EXT.has(ext)) return [{ name, src, type: "image" as const }];
      if (VIDEO_EXT.has(ext)) return [{ name, src, type: "video" as const }];
      return [];
    });
}

export default function GalleryPage() {
  const media = getMedia();
  const photos = media.filter((m) => m.type === "image");
  const videos = media.filter((m) => m.type === "video");

  return (
    <>
      <section className="bg-primary py-20 text-center text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Gallery</h1>
          <p className="text-accent text-xl">Our work in photos and video</p>
        </div>
      </section>

      {media.length === 0 && (
        <section className="py-16">
          <p className="text-center text-gray-600">
            New photos and videos are coming soon.{" "}
            <Link href="/contact" className="text-accent font-semibold">
              Contact us
            </Link>{" "}
            to see our work.
          </p>
        </section>
      )}

      {photos.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="section-title text-center mb-10">Photos</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {photos.map((m) => {
                const caption = CAPTIONS[m.name] ?? "Tarimbia Construction project";
                return (
                  <figure key={m.name} className="rounded-lg overflow-hidden shadow-lg bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={m.src}
                      alt={caption}
                      loading="lazy"
                      className="w-full h-64 object-cover"
                    />
                    <figcaption className="p-4 text-sm text-gray-600">{caption}</figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {videos.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="section-title text-center mb-10">Videos</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {videos.map((m, i) => {
                const caption = VIDEO_CAPTIONS[m.name] ?? `Site video ${i + 1}`;
                return (
                  <figure key={m.name} className="rounded-lg overflow-hidden shadow-lg bg-white">
                    <video
                      src={m.src}
                      controls
                      preload="metadata"
                      aria-label={caption}
                      className="w-full bg-black"
                    />
                    <figcaption className="p-4 text-sm text-gray-600">{caption}</figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
