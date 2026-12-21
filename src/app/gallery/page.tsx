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

  return (
    <>
      <section className="bg-primary py-20 text-center text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Gallery</h1>
          <p className="text-accent text-xl">Our work in photos and video</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          {media.length === 0 ? (
            <p className="text-center text-gray-600">
              New photos and videos are coming soon.{" "}
              <Link href="/contact" className="text-accent font-semibold">
                Contact us
              </Link>{" "}
              to see our work.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {media.map((m) => (
                <div key={m.name} className="rounded-lg overflow-hidden shadow-lg bg-gray-100">
                  {m.type === "image" ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={m.src}
                      alt="Tarimbia Construction project"
                      loading="lazy"
                      className="w-full h-64 object-cover"
                    />
                  ) : (
                    <video src={m.src} controls preload="metadata" className="w-full h-64 object-cover" />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
