import React from 'react';
import { Composition } from 'remotion';
import { MainComposition } from './MainComposition';
import { ACTIVE_PROJECT } from './projectConfig';
import { SOFTWARENT_PROJECT } from './softwarentProject';
import { GorentComposition } from './scenes/gorent/GorentComposition';
import {
  GORENT_MONOPOLI_FRAMES,
  GoRentMonopoliComposition,
} from './scenes/gorent/GoRentMonopoliComposition';
import {
  MAGI_COMMERCIAL_FRAMES,
  MagiCommercialComposition,
} from './scenes/magi/MagiCommercialComposition';
import { TukuTakaComposition, TUKU_TOTAL_FRAMES } from './scenes/TukuTakaComposition';
import {
  SOFTWARENT_0214_FRAMES,
  SoftwaRent0214Composition,
} from './scenes/SoftwaRent0214Composition';
import {
  SOFTWARENT_TESTIMONIANZA1_FRAMES,
  SoftwaRentTestimonianza1,
} from './scenes/SoftwaRentTestimonianza1';
import {
  SOFTWARENT_TESTIMONIANZA2_FRAMES,
  SoftwaRentTestimonianza2,
} from './scenes/SoftwaRentTestimonianza2';
import {
  SOFTWARENT_THREE3D_FRAMES,
  SoftwaRentThree3D,
} from './scenes/SoftwaRentThree3D';
import {
  SOFTWARENT_0214_THREE_TEST_FRAMES,
  SoftwaRent0214ThreeTest,
} from './scenes/SoftwaRent0214ThreeTest';
import {
  SOFTWARENT_0214_CAPITAL_FRAMES,
  SoftwaRent0214Capital,
} from './scenes/SoftwaRent0214Capital';

export const RemotionRoot: React.FC = () => {
  const durationInFrames = Math.max(
    1,
    Math.round(ACTIVE_PROJECT.durationInSeconds * ACTIVE_PROJECT.fps)
  );

  return (
    <>
      <Composition
        id="VideoComposition"
        component={MainComposition}
        durationInFrames={durationInFrames}
        fps={ACTIVE_PROJECT.fps}
        width={ACTIVE_PROJECT.width}
        height={ACTIVE_PROJECT.height}
        defaultProps={{ config: ACTIVE_PROJECT }}
      />
      <Composition
        id="SoftwaRentAd"
        component={MainComposition}
        durationInFrames={Math.round(SOFTWARENT_PROJECT.durationInSeconds * SOFTWARENT_PROJECT.fps)}
        fps={SOFTWARENT_PROJECT.fps}
        width={SOFTWARENT_PROJECT.width}
        height={SOFTWARENT_PROJECT.height}
        defaultProps={{ config: SOFTWARENT_PROJECT }}
      />
      <Composition
        id="VideoComposition16x9"
        component={MainComposition}
        durationInFrames={durationInFrames}
        fps={ACTIVE_PROJECT.fps}
        width={1920}
        height={1080}
        defaultProps={{
          config: { ...ACTIVE_PROJECT, width: 1920, height: 1080 },
        }}
      />
      <Composition
        id="GorentMagiMonopoli"
        component={MagiCommercialComposition}
        durationInFrames={MAGI_COMMERCIAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GoRentMonopoli"
        component={GoRentMonopoliComposition}
        durationInFrames={GORENT_MONOPOLI_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GorentSpotBozza"
        component={GorentComposition}
        durationInFrames={290}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SoftwaRent0214"
        component={SoftwaRent0214Composition}
        durationInFrames={SOFTWARENT_0214_FRAMES}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ hasVideo: true }}
      />
      <Composition
        id="SoftwaRentTestimonianza1"
        component={SoftwaRentTestimonianza1}
        durationInFrames={SOFTWARENT_TESTIMONIANZA1_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SoftwaRentTestimonianza2"
        component={SoftwaRentTestimonianza2}
        durationInFrames={SOFTWARENT_TESTIMONIANZA2_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SoftwaRentThree3D"
        component={SoftwaRentThree3D}
        durationInFrames={SOFTWARENT_THREE3D_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SoftwaRent0214ThreeTest"
        component={SoftwaRent0214ThreeTest}
        durationInFrames={SOFTWARENT_0214_THREE_TEST_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SoftwaRent0214Capital"
        component={SoftwaRent0214Capital}
        durationInFrames={SOFTWARENT_0214_CAPITAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TukuTaka"
        component={TukuTakaComposition}
        durationInFrames={TUKU_TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
