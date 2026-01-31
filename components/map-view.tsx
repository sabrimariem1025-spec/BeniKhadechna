'use client';

import { useEffect, useRef } from 'react';
import { Location } from '@/lib/locations-data';

interface MapViewProps {
  locations: Location[];
  selectedLocation: string | null;
  onSelectLocation: (id: string) => void;
  language: 'en' | 'ar';
}

export function MapView({ locations, selectedLocation, onSelectLocation, language }: MapViewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Draw background
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#e8dfd5');
    gradient.addColorStop(1, '#f5f1ed');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw decorative map elements
    ctx.strokeStyle = '#d4a574';
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.2;

    // Draw grid pattern
    for (let i = 0; i < canvas.width; i += 50) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, canvas.height);
      ctx.stroke();
    }

    for (let i = 0; i < canvas.height; i += 50) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(canvas.width, i);
      ctx.stroke();
    }

    ctx.globalAlpha = 1;

    // Calculate bounds for locations
    const latitudes = locations.map((l) => l.latitude);
    const longitudes = locations.map((l) => l.longitude);

    const minLat = Math.min(...latitudes);
    const maxLat = Math.max(...latitudes);
    const minLon = Math.min(...longitudes);
    const maxLon = Math.max(...longitudes);

    const latRange = maxLat - minLat || 0.01;
    const lonRange = maxLon - minLon || 0.01;

    // Padding
    const padding = 60;
    const mapWidth = canvas.width - padding * 2;
    const mapHeight = canvas.height - padding * 2;

    // Draw locations
    locations.forEach((location) => {
      // Normalize coordinates to canvas
      const x = padding + ((location.longitude - minLon) / lonRange) * mapWidth;
      const y = padding + ((maxLat - location.latitude) / latRange) * mapHeight;

      const isSelected = selectedLocation === location.id;
      const baseSize = 24;
      const size = isSelected ? 32 : baseSize;

      // Draw location marker
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);

      // Color by type
      let color = '#8b6f47';
      if (location.type === 'site') color = '#8b6f47';
      else if (location.type === 'artisan') color = '#d4a574';
      else if (location.type === 'guesthouse') color = '#6b5d4f';

      ctx.fillStyle = isSelected ? '#ffffff' : color;
      ctx.fill();

      if (isSelected) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.stroke();

        // Draw glow
        ctx.strokeStyle = color + '33';
        ctx.lineWidth = 8;
        ctx.stroke();
      } else {
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Draw label on hover/select
      if (isSelected) {
        const text = language === 'en' ? location.name : location.nameAr;
        ctx.fillStyle = '#2d2520';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(text, x, y + size + 20);
      }
    });

    // Draw legend
    const legendX = 20;
    const legendY = canvas.height - 100;
    const legendItemSpacing = 25;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(legendX - 10, legendY - 10, 180, 90);
    ctx.strokeStyle = '#d4a574';
    ctx.lineWidth = 1;
    ctx.strokeRect(legendX - 10, legendY - 10, 180, 90);

    const legendItems = [
      { label: 'Archaeological Sites', label_ar: 'المعالم الأثرية', color: '#8b6f47' },
      { label: 'Artisans', label_ar: 'الحرفيين', color: '#d4a574' },
      { label: 'Guesthouses', label_ar: 'دور الضيافة', color: '#6b5d4f' },
    ];

    ctx.fillStyle = '#2d2520';
    ctx.font = '11px sans-serif';
    ctx.textAlign = 'left';

    legendItems.forEach((item, index) => {
      const y = legendY + index * legendItemSpacing;
      ctx.fillStyle = item.color;
      ctx.beginPath();
      ctx.arc(legendX + 5, y + 5, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#2d2520';
      ctx.fillText(language === 'en' ? item.label : item.label_ar, legendX + 15, y + 8);
    });
  }, [locations, selectedLocation, language]);

  return (
    <div className='w-full'>
      <div className='relative w-full h-96 bg-muted rounded-lg overflow-hidden cursor-pointer'>
        <canvas
          ref={canvasRef}
          onClick={(e) => {
            const canvas = canvasRef.current;
            if (!canvas) return;

            const rect = canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calculate bounds for locations
            const latitudes = locations.map((l) => l.latitude);
            const longitudes = locations.map((l) => l.longitude);

            const minLat = Math.min(...latitudes);
            const maxLat = Math.max(...latitudes);
            const minLon = Math.min(...longitudes);
            const maxLon = Math.max(...longitudes);

            const latRange = maxLat - minLat || 0.01;
            const lonRange = maxLon - minLon || 0.01;

            const padding = 60;
            const mapWidth = canvas.width - padding * 2;
            const mapHeight = canvas.height - padding * 2;

            // Check which location was clicked
            locations.forEach((location) => {
              const locX = padding + ((location.longitude - minLon) / lonRange) * mapWidth;
              const locY = padding + ((maxLat - location.latitude) / latRange) * mapHeight;
              const distance = Math.sqrt((x - locX) ** 2 + (y - locY) ** 2);

              if (distance < 32) {
                onSelectLocation(location.id);
              }
            });
          }}
          className='w-full h-full cursor-pointer'
        />
      </div>
      <p className='text-xs text-muted-foreground mt-2 text-center'>
        {language === 'en' ? 'Click on locations to explore' : 'انقر على المواقع للاستكشاف'}
      </p>
    </div>
  );
}
