'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

// Ensure TypeScript knows about the google.maps namespace
declare const google: typeof globalThis.google;

interface MapProps {
  center: {
    lat: number;
    lng: number;
  };
  zoom?: number;
  className?: string;
}

export default function Map({ center, zoom = 15, className = '' }: MapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<google.maps.Map | null>(null);
  const marker = useRef<google.maps.Marker | null>(null);

  useEffect(() => {
    // Check if Google Maps API is already loaded
    if (!window.google) {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places`;
      script.async = true;
      script.onload = initializeMap;
      document.head.appendChild(script);
    } else {
      initializeMap();
    }

    function initializeMap() {
      if (!mapRef.current) return;

      // Create map instance
      mapInstance.current = new google.maps.Map(mapRef.current, {
        center: center,
        zoom: zoom,
        styles: [
          {
            featureType: 'all',
            elementType: 'geometry',
            stylers: [{ color: '#242f3e' }],
          },
          {
            featureType: 'all',
            elementType: 'labels.text.stroke',
            stylers: [{ color: '#242f3e' }],
          },
          {
            featureType: 'all',
            elementType: 'labels.text.fill',
            stylers: [{ color: '#746855' }],
          },
          {
            featureType: 'poi',
            elementType: 'geometry',
            stylers: [{ color: '#263238' }],
          },
          {
            featureType: 'poi.park',
            elementType: 'geometry',
            stylers: [{ color: '#263c3f' }],
          },
          {
            featureType: 'road',
            elementType: 'geometry',
            stylers: [{ color: '#38414e' }],
          },
          {
            featureType: 'road',
            elementType: 'geometry.stroke',
            stylers: [{ color: '#212a37' }],
          },
          {
            featureType: 'water',
            elementType: 'geometry',
            stylers: [{ color: '#17263c' }],
          },
        ],
        disableDefaultUI: true,
        zoomControl: true,
        zoomControlOptions: {
          position: google.maps.ControlPosition.RIGHT_BOTTOM,
        },
      });

      // Add marker
      marker.current = new google.maps.Marker({
        position: center,
        map: mapInstance.current,
        title: 'Everland Fesztivál',
        icon: {
          url: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iI2E4NTVmNyIgZD0iTTEyIDJDNi40OCAyIDIgNi40OCAyIDEyczQuNDggMTAgMTAgMTAgMTAtNC40OCAxMC0xMFMxNy41MiAyIDEyIDJ6bS0xIDE4aDJ2LTJoLTJ2MnptMi4wNy03Ljc1bC0uOS0uOTJDLjA2IDEwLjU0IDAgMTEuODMgMCAxM2MwIDEuMTEuOSAyIDIgMmg3di43NWMwIDEuMTkgMS4wOSAyLjA5IDIuMjUgMi4yNVYxOGgxdi0yLjI1YzEuMTYtLjE2IDIuMjUtMS4wNiAyLjI1LTIuMjVWMTNjMC0uNTUtLjQ1LTEtMS0xSDEydi0xLjVjMC0uNDEtLjM0LS43NS0uNzUtLjc1cy0uNzUuMzQtLjc1Ljc1di41SDEwbC0zLjY1LTMuNjVDNS41MiA4Ljc4IDUuNiA4LjE1IDYgNy43NWMuNDUtLjM2IDEuMDgtLjQyIDEuNTYtLjE1TDEyIDEwLjVsNC40NC0yLjljLjQ4LS4yNyAxLjEtLjIgMS41Ni4xNS4zOS4zMS41NC44MS40NCAxLjI1eiIvPjwvc3ZnPg==',
          scaledSize: new google.maps.Size(40, 40),
          anchor: new google.maps.Point(20, 40),
        },
      } as google.maps.MarkerOptions);

      // Add info window
      const infoWindow = new google.maps.InfoWindow({
        content: `
          <div class="p-2">
            <h3 class="font-bold text-gray-900">Everland Fesztivál</h3>
            <p class="text-sm text-gray-700">Szent-Györgyi Albert u. 1-3.</p>
            <p class="text-sm text-gray-700">6722 Szeged, Magyarország</p>
          </div>
        `,
      });

      // Show info window on marker click
      google.maps.event.addListener(marker.current as google.maps.Marker, 'click', () => {
        infoWindow.open(mapInstance.current, marker.current);
      });
    }

    // Cleanup function
    return () => {
      if (marker.current) {
        marker.current.setMap(null);
      }
      if (mapInstance.current) {
        // No direct way to remove the map instance, but we can clear the div
        if (mapRef.current) {
          mapRef.current.innerHTML = '';
        }
      }
    };
  }, [center, zoom]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px 0px 0px 0px" }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className={`overflow-hidden rounded-xl shadow-xl border border-gray-800/50 ${className}`}
    >
      <div 
        ref={mapRef} 
        className="w-full h-full min-h-[300px] md:min-h-[400px]"
        aria-label="Térkép a fesztivál helyszínéről"
      />
      <div className="bg-black/90 p-3 text-center text-sm text-gray-400">
        <p>Kattints a térképre a részletekért</p>
      </div>
    </motion.div>
  );
}
