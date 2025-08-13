'use client';

import { useEffect, useRef } from 'react';

export default function TestVideoPage() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    console.log('Video element found, source:', video.currentSrc);
    
    const handleCanPlay = () => {
      console.log('Video can play');
      video.play().catch(error => {
        console.error('Error playing video:', error);
      });
    };

    const handleError = (e: Event) => {
      console.error('Video error:', e);
      console.error('Video error details:', video.error);
    };

    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('error', handleError);

    return () => {
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('error', handleError);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <h1 className="text-2xl font-bold mb-8">Video Test Page</h1>
      
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-lg overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          controls
          className="w-full"
        >
          <source src="/videos/hero-background-optimized.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        <div className="p-4">
          <h2 className="text-lg font-semibold mb-2">Video Information</h2>
          <p className="text-sm text-gray-600 mb-4">
            If you can see and hear this video, then the video file is accessible and playable.
          </p>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="font-medium">Video Source:</span>
              <code className="bg-gray-100 px-2 py-1 rounded">/videos/hero-background-optimized.mp4</code>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">File Size:</span>
              <span>4.8 MB</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Resolution:</span>
              <span>1280x720</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <h3 className="font-medium text-yellow-800 mb-2">Troubleshooting</h3>
        <ul className="list-disc list-inside text-sm text-yellow-700 space-y-1">
          <li>If the video doesn&apos;t play, check the browser console for errors (F12 &gt; Console)</li>
          <li>Make sure the video file exists at <code>public/videos/hero-background-optimized.mp4</code></li>
          <li>Try opening the video directly: <a href="/videos/hero-background-optimized.mp4" className="text-blue-600 underline" target="_blank" rel="noopener noreferrer">Open Video</a></li>
        </ul>
      </div>
    </div>
  );
}
