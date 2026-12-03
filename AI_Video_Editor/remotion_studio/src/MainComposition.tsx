import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { CAMERA_MOTION, COLORS, SPRING_PRESETS } from './constants';
import { CaptionsOverlay } from './components/CaptionsOverlay';
import { GreenFlashTransition } from './components/GreenFlashTransition';
import { WhipPanTransition } from './components/WhipPanTransition';
import { SCENE_REGISTRY } from './scenes';
import type { ProjectConfig } from './types';

export type MainCompositionProps = {
  config: ProjectConfig;
};

export const MainComposition: React.FC<MainCompositionProps> = ({ config }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const currentTime = frame / fps;

  const activeScene = config.scenes.find(
    (s) => currentTime >= s.startSec && currentTime < s.endSec
  );

  const captionsVisible = activeScene ? activeScene.showCaptions !== false : true;
  const targetPunch = activeScene?.punchInScale ?? CAMERA_MOTION.subtleZoomMin;

  // Micro-movimento camera (slow zoom 2–3%) + spring morbido sui punch-in
  const slowZoom =
    CAMERA_MOTION.subtleZoomMin +
    (CAMERA_MOTION.subtleZoomMax - CAMERA_MOTION.subtleZoomMin) *
      Math.min(1, frame / Math.max(1, durationInFrames));

  const sceneStartFrame = activeScene ? Math.round(activeScene.startSec * fps) : 0;
  const punchProgress = spring({
    frame: Math.max(0, frame - sceneStartFrame),
    fps,
    config: SPRING_PRESETS.heavy,
  });

  const combinedScale =
    slowZoom * (1 + (targetPunch - 1) * punchProgress);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDark }}>
      {/* Base A-Roll Layer con micro-movimento camera */}
      {config.aRollSrc ? (
        <AbsoluteFill
          style={{
            transform: `scale(${combinedScale})`,
            transformOrigin: 'center center',
            translate: '-1.2px 2.1px'
          }}
        >
          <OffthreadVideo
            src={staticFile(config.aRollSrc)}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </AbsoluteFill>
      ) : (
        <AbsoluteFill
          style={{
            transform: `scale(${combinedScale})`,
            background:
              'radial-gradient(circle at 50% 25%, #1A2236 0%, #0B0D12 75%)',
          }}
        />
      )}

      {/* Modular Scene Overlays (Ogni ID scena è una Sequence isolata) */}
      {config.scenes.map((scene) => {
        const SceneComponent = SCENE_REGISTRY[scene.component];
        const fromFrame = Math.round(scene.startSec * fps);
        const durationInFramesScene = Math.max(
          1,
          Math.round((scene.endSec - scene.startSec) * fps)
        );
        return (
          <React.Fragment key={scene.id}>
            {SceneComponent ? (
              <Sequence
                name={`Scene ${scene.id} (${scene.component})`}
                from={fromFrame}
                durationInFrames={durationInFramesScene}
              >
                <SceneComponent {...(scene.props ?? {})} />
              </Sequence>
            ) : null}
            {scene.greenFlashOnEnter ? (
              <Sequence
                name={`Flash ${scene.id}`}
                from={fromFrame}
                durationInFrames={10}
              >
                <GreenFlashTransition />
              </Sequence>
            ) : null}
            {scene.whipPanOnEnter ? (
              <Sequence
                name={`WhipPan ${scene.id}`}
                from={fromFrame}
                durationInFrames={8}
              >
                <WhipPanTransition />
              </Sequence>
            ) : null}
          </React.Fragment>
        );
      })}

      {/* Word-level Synchronized Captions */}
      <CaptionsOverlay
        words={config.words}
        visible={captionsVisible}
        highlightKeywords={config.highlightKeywords ?? []}
        accentColor={config.accentColor}
        position={activeScene?.captionPosition ?? 'center-low'}
      />
    </AbsoluteFill>
  );
};
