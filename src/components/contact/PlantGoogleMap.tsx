import React, { useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { MapPin } from 'lucide-react';

interface PlantGoogleMapProps {
  lat: number;
  lng: number;
  title: string;
  address: string;
}

const PlantMarkerWithInfo: React.FC<PlantGoogleMapProps> = ({ lat, lng, title, address }) => {
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat, lng }}
        title={title}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin background="#F28C28" borderColor="#0B2A4A" glyphColor="#FFFFFF" scale={1.15} />
      </AdvancedMarker>
      {infoOpen && marker && (
        <InfoWindow anchor={marker} maxWidth={260} onCloseClick={() => setInfoOpen(false)}>
          <div className="p-1 text-slate-800">
            <div className="font-bold text-sm text-[#0B2A4A] mb-1">{title}</div>
            <p className="text-xs text-slate-600 leading-relaxed">{address}</p>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

export const PlantGoogleMap: React.FC<PlantGoogleMapProps> = ({ lat, lng, title, address }) => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  if (!apiKey || apiKey === 'MY_GOOGLE_MAPS_API_KEY') {
    return (
      <div className="h-[380px] w-full bg-[#0B2A4A]/5 border border-slate-200 rounded-lg flex flex-col items-center justify-center p-6 text-center">
        <MapPin className="w-8 h-8 text-[#F28C28] mb-2" />
        <div className="font-display font-bold text-[#0B2A4A] mb-1">{title}</div>
        <p className="text-xs text-slate-600 max-w-sm mb-2">{address}</p>
        <span className="text-xs font-mono text-slate-500 tabular-nums">
          Coordinates: {lat.toFixed(4)}, {lng.toFixed(4)}
        </span>
      </div>
    );
  }

  return (
    <div className="h-[380px] w-full rounded-lg overflow-hidden border border-slate-200">
      <APIProvider apiKey={apiKey} libraries={['marker']} language="en" region="IN">
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={{ lat, lng }}
          defaultZoom={13}
          gestureHandling="cooperative"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
          <PlantMarkerWithInfo lat={lat} lng={lng} title={title} address={address} />
        </GoogleMap>
      </APIProvider>
    </div>
  );
};
