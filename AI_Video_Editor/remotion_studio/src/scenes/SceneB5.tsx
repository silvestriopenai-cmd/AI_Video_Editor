import React from 'react';
import { CtaPill } from '../components/CtaPill';

export interface SceneB5Props {
  label?: string;
}

/**
 * Modular Scene B5 — Chiusura & CTA Signature (project_01)
 */
export const SceneB5: React.FC<SceneB5Props> = ({ label = 'Clicca qui' }) => {
  return <CtaPill label={label} />;
};
