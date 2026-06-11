import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';

const images = [
  "https://drive.google.com/uc?export=view&id=1ZivY_Oa8F8D2Zc6C1EI7BUSIcC0zH6MJ",
  "https://drive.google.com/uc?export=view&id=1_1-voFblByXbp2YZ3H3lm0GtTyFJmjt3",
  "https://drive.google.com/uc?export=view&id=1mQhDCykp28wRIY4sRdikHpdMSmaxxxM3",
  "https://drive.google.com/uc?export=view&id=1JWKzKaDMkCjJcZ91DwWRTBNKMi3m7nVR",
  "https://drive.google.com/uc?export=view&id=1q8Seavk5EbgaFKfasKrwJhH-8UZZQPbq",
  "https://drive.google.com/uc?export=view&id=1SrugUZPdByJWRIkgm3BkGawwtnb1ccsX",
  "https://drive.google.com/uc?export=view&id=1phrK78cgevtaM_VCmF68_LAv2W5Uaay2",
  "https://drive.google.com/uc?export=view&id=1xkJzUYP0CuFANQ1ocyZNdFc5-h3_4Qps",
  "https://drive.google.com/uc?export=view&id=1YhQhaZx7YZys65vQQ-GO8jnVmeZZ6sgR",
  "https://drive.google.com/uc?export=view&id=1047Xb1J0gqjT-5uzo4ff4RtDujfXRxGB"
];

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-slate-50 py-32 sm:py-40">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-12">
          <Link href="/" className="inline-flex items-center text-red-800 font-medium hover:text-red-900 transition-colors mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 tracking-tight">Our Gallery</h1>
          <p className="text-slate-500 font-light text-lg sm:text-xl max-w-2xl">
            A visual journey of our work, the smiles we share, and the bright futures being built every day at Good Shepherd in Eastern Sri Lanka.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 auto-rows-max">
          {images.map((src, index) => (
            <div 
              key={index}
              className={`relative overflow-hidden rounded-3xl bg-slate-200 group aspect-[4/3] ${
                index % 4 === 0 ? 'sm:col-span-2 lg:col-span-2 aspect-[16/9]' : '' // Make some items span larger
              }`}
            >
              {/* Note: Google Drive image viewing links may redirect, disabling optimization helps */}
              <Image 
                src={src} 
                alt={`Good Shepherd Gallery Image ${index + 1}`}
                fill
                referrerPolicy="no-referrer"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
