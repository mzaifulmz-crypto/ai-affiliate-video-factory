import React from 'react';
import { AbsoluteFill, Sequence, Video } from 'remotion';
// Remotion composition mirroring the FFmpeg export layout (1080x1920).
// MVP export uses FFmpeg (free, no licence key); this composition is for
// future Remotion Player preview / programmatic variants.
export const AffiliateVideo = ({ clips = [], hook = '', cta = '' }) => (
  <AbsoluteFill style={{ backgroundColor: 'black' }}>
    {clips.map((src, i) => (
      <Sequence key={i} from={i * 150} durationInFrames={150}>
        <Video src={src} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </Sequence>
    ))}
    <div style={{ position: 'absolute', top: '8%', width: '100%', textAlign: 'center', color: '#ffe600', fontSize: 64, fontWeight: 900 }}>{hook}</div>
    <div style={{ position: 'absolute', bottom: '4%', width: '100%', textAlign: 'center', color: 'white', fontSize: 52, fontWeight: 800 }}>{cta}</div>
  </AbsoluteFill>
);
export const affiliateComposition = { id: 'AffiliateVideo', component: AffiliateVideo, width: 1080, height: 1920, fps: 30, durationInFrames: 300 };
