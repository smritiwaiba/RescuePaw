"use client";

import dynamic from "next/dynamic";

const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => <div className="h-64 bg-gray-100 rounded-lg animate-pulse" />,
});

export default function ReportMap({ latitude, longitude }: { latitude: number; longitude: number }) {
  return <MapView latitude={latitude} longitude={longitude} />;
}
