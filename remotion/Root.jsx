import React from 'react';
import { Composition } from 'remotion';
import { AffiliateVideo } from './AffiliateVideo';
export const RemotionRoot = () => (
  <Composition id="AffiliateVideo" component={AffiliateVideo} width={1080} height={1920} fps={30} durationInFrames={300}
    defaultProps={{ clips: [], hook: 'Test hook Malaysia!', cta: 'Klik beg kuning' }} />
);
