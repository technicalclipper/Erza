import React from 'react';
import {AbsoluteFill, Html5Audio, staticFile, useCurrentFrame} from 'remotion';
import {COLORS, T} from './config';
import {EXPO_OUT, inOut, mix, prog} from './lib/anim';
import {PHONE} from './layout';
import {cameraAt, phoneAt} from './rig';
import {F} from './timeline';
import {Background, FilmFinish, Sweep} from './components/Effects';
import {PhoneBody} from './components/Phone';
import {FloodCounter, FloodHeadlines, FloodScreen, floodCoral} from './scenes/Flood';
import {LogoReveal, RewindClock} from './scenes/Rewind';
import {SetupOverlay, SetupScreen} from './scenes/Setup';
import {PipelineOverlay, PipelineScreen} from './scenes/Pipeline';
import {ReplayHeadline, ReplayScreen} from './scenes/Replay';
import {Boundary, EndCard, OnDeviceOverlay, ScreenParticles, fadeToBlack} from './scenes/OnDevice';

/** Which screen the phone shows, with cross-fades between scenes. */
const Screens: React.FC<{frame: number}> = ({frame}) => {
  const x45 = F(0.4);
  const setupO = frame >= F(T.s4PhoneIn) - 1 ? 1 - prog(frame, F(T.s4Out), x45) : 0;
  const pipeO = prog(frame, F(T.s4Out), x45) * (1 - prog(frame, F(T.s6PhoneMove), x45));
  const replayO = prog(frame, F(T.s6PhoneMove), x45);
  const layer = (o: number, node: React.ReactNode) =>
    o > 0.001 ? <div style={{position: 'absolute', inset: 0, opacity: o}}>{node}</div> : null;
  return (
    <>
      {frame < F(T.s4PhoneIn) && <FloodScreen frame={frame} />}
      {layer(setupO, <SetupScreen frame={frame} />)}
      {layer(pipeO, <PipelineScreen frame={frame} />)}
      {layer(replayO, <ReplayScreen frame={frame} />)}
      {frame >= F(T.pullBack) && <ScreenParticles frame={frame} />}
    </>
  );
};

export const ErzaVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const ph = phoneAt(frame);
  const cam = cameraAt(frame);

  // a small vibration as the phone appears (the buzz)
  const shakeAmt = 1 - prog(frame, F(T.phoneIn), F(0.7), EXPO_OUT);
  const shake = frame >= F(T.phoneIn) ? Math.sin(frame * 2.4) * 3 * shakeAmt : 0;

  const coral = floodCoral(frame);
  const warm = mix(0.55, 1, prog(frame, F(T.rewindEnd), 60)) * (1 - 0.6 * coral);
  const toPipeline = inOut(frame, F(T.pipelineIn), 50, F(T.s5Out), 40);
  const toLogo = Math.max(
    inOut(frame, F(T.rewindEnd), 30, F(T.s3Out), 30),
    prog(frame, F(T.morph), 40),
  );
  const glowX = mix(mix(ph.x, 1150, toPipeline), 960, toLogo);
  const glowY = mix(ph.y, 420, toLogo);
  const fromBlack = 1 - prog(frame, F(0.35), F(1.1));

  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <Background glowX={glowX} glowY={glowY} warm={warm} coral={coral} cover={toLogo} />
      {fromBlack > 0 && <AbsoluteFill style={{background: '#000', opacity: fromBlack}} />}

      <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '960px 540px'}}>
        <RewindClock frame={frame} cx={ph.x} cy={ph.y} />
        {ph.o > 0.002 && (
          <div
            style={{
              position: 'absolute',
              left: ph.x - PHONE.w / 2 + shake,
              top: ph.y - PHONE.h / 2,
              width: PHONE.w,
              height: PHONE.h,
              transform: `scale(${ph.s})`,
              opacity: ph.o,
            }}
          >
            <PhoneBody>
              <Screens frame={frame} />
            </PhoneBody>
          </div>
        )}
        <LogoReveal frame={frame} />
        <FloodHeadlines frame={frame} />
        <SetupOverlay frame={frame} />
        <PipelineOverlay frame={frame} />
        <ReplayHeadline frame={frame} />
        <OnDeviceOverlay frame={frame} />
        <Boundary frame={frame} />
        <EndCard frame={frame} />
      </AbsoluteFill>

      <FloodCounter frame={frame} />
      {T.cuts.map((c, i) => (
        <Sweep key={c} frame={frame} at={F(c)} dir={i % 2 ? -1 : 1} />
      ))}
      <FilmFinish frame={frame} />
      <AbsoluteFill style={{background: '#000', opacity: fadeToBlack(frame)}} />
      <Html5Audio src={staticFile('sfx/sfx.wav')} />
    </AbsoluteFill>
  );
};

export const BG = COLORS.bg;
