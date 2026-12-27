'use client';

import { useEffect, useRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MapPin } from 'lucide-react';

declare global {
  interface Window {
    google: any;
  }
}

// 地圖樣式設定
const MAP_STYLE = [
  // === 隱藏多餘圖示與雜訊 ===
  { "elementType": "labels.icon", "stylers": [{ "visibility": "off" }] }, // 隱藏所有預設小圖示
  { "featureType": "poi", "stylers": [{ "visibility": "off" }] }, // 隱藏商家、餐廳、景點 (POI)
  { "featureType": "transit.station", "stylers": [{ "visibility": "on" }] }, // 顯示捷運/火車站點（改為 off 可隱藏）
  { "featureType": "transit.station", "elementType": "labels.text.fill", "stylers": [{ "color": "#d4d4d4" }] }, // 捷運/火車站名文字顏色
  { "featureType": "administrative.land_parcel", "stylers": [{ "visibility": "off" }] }, // 隱藏地籍邊界線
  { "featureType": "administrative.neighborhood", "stylers": [{ "visibility": "off" }] }, // 隱藏里界/小區名稱
  { "featureType": "road.local", "elementType": "labels", "stylers": [{ "visibility": "off" }] }, // 隱藏小巷弄路名，只留主要幹道

  // === 亮度與黑白對比配色 ===
  { "elementType": "geometry", "stylers": [{ "color": "#0a0a0a" }] }, // 陸地背景底色
  { "elementType": "labels.text.stroke", "stylers": [{ "color": "#1a1a1a" }] }, // 文字外框描邊（建議與底色接近）
  { "elementType": "labels.text.fill", "stylers": [{ "color": "#b0b0b0" }] }, // 一般地名文字顏色
  { "featureType": "road", "elementType": "geometry", "stylers": [{ "color": "#3a3a3a" }] }, // 一般道路線條顏色
  { "featureType": "road", "elementType": "labels.text.fill", "stylers": [{ "color": "#a8a8a8" }] }, // 道路名稱文字顏色
  { "featureType": "road.highway", "elementType": "geometry", "stylers": [{ "color": "#555555" }] }, // 主要幹道與高架道路顏色
  { "featureType": "water", "elementType": "geometry", "stylers": [{ "color": "#0d0d0d" }] }, // 河流與水域底色
];


// 南港展覽館 2 館
const VENUE_LOCATION = { lat: 25.0566, lng: 121.6181 };

export default function ExhibitionMap() {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    if (!apiKey || !mapRef.current) return;

    const initMap = () => {
      if (!mapRef.current) return;

      const map = new window.google.maps.Map(mapRef.current, {
        center: VENUE_LOCATION,
        zoom: 16,
        styles: MAP_STYLE,
        disableDefaultUI: true,
        zoomControl: true,
        zoomControlOptions: {
          position: window.google.maps.ControlPosition.LEFT_BOTTOM,
        },
      });

      // 將 Lucide 元件轉成靜態 SVG 字串
      const svgPin = renderToStaticMarkup(
        <MapPin size={40} color="#fafafa" strokeWidth={2} />
      );

      new window.google.maps.Marker({
        position: VENUE_LOCATION,
        map,
        icon: {
          url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svgPin)}`,
          scaledSize: new window.google.maps.Size(40, 40),
          anchor: new window.google.maps.Point(20, 40),
        },
      });
    };

    if (window.google?.maps) {
      initMap();
      return;
    }

    const scriptId = 'google-maps-script';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}`;
      script.async = true;
      script.defer = true;
      script.onload = initMap;
      document.head.appendChild(script);
    }
  }, []);

  return <div ref={mapRef} className="w-full h-125 bg-background" />;
}