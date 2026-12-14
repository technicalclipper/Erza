import React from 'react';
import {Composition} from 'remotion';
import {VIDEO} from './config';
import {TOTAL_FRAMES} from './timeline';
import {ErzaVideo} from './Video';

export const RemotionRoot: React.FC = () => (
  <Composition id="Erza" component={ErzaVideo} durationInFrames={TOTAL_FRAMES} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
);
