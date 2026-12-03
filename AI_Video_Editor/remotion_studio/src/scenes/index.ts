import React from 'react';
import { SceneB1 } from './SceneB1';
import { SceneB2 } from './SceneB2';
import { SceneB3 } from './SceneB3';
import { SceneB4 } from './SceneB4';
import { SceneB5 } from './SceneB5';
import { DoubtHandsBadges, HandFloatingBadges, Hands360Badge, SoftwaRentGridScene } from './SoftwaRentGridScenes';

/**
 * Registry of modular scene components.
 * Each scene ID maps to an isolated React component for surgical edits.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const SCENE_REGISTRY: Record<string, React.FC<any>> = {
  SceneB1,
  SceneB2,
  SceneB3,
  SceneB4,
  SceneB5,
  SoftwaRentGridScene,
  HandFloatingBadges,
  DoubtHandsBadges,
  Hands360Badge,
};
