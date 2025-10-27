import { ShieldCheck, MessageSquare, MapPin, Wifi } from 'lucide-react';
import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <div
      className="rounded-lg flex items-center justify-center"
      style={{ width: 32, height: 32 }}
    >
      <div
        className="relative flex items-center justify-center rounded-full"
        style={{ width: 28, height: 28, border: '2px solid #3b82f6' }}
      >
        <Wifi
          className="absolute text-orange-400"
          style={{ top: 4, left: 4, width: 12, height: 12 }}
          strokeWidth={2}
        />
        <ShieldCheck
          className="absolute text-green-500"
          style={{ top: 4, right: 4, width: 12, height: 12 }}
          strokeWidth={2}
        />
        <MapPin
          className="absolute text-red-500"
          style={{ bottom: 4, left: 4, width: 12, height: 12 }}
          strokeWidth={2}
        />
        <MessageSquare
          className="absolute text-blue-400"
          style={{ bottom: 4, right: 4, width: 12, height: 12 }}
          strokeWidth={2}
        />
      </div>
    </div>
  );
}
