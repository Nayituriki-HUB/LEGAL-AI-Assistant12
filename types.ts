import React from 'react';

export interface TimelineEvent {
  date: string;
  description: string;
}

export type ProfileId = 'lawyer' | 'paralegal' | 'assistant' | 'judge' | 'mediator';
export type ToolId = 'summarizer' | 'explainer' | 'timeline' | 'drafter' | 'research' | 'evidence' | 'video';

export interface Profile {
  id: ProfileId;
  name: string;
  description: string;
  icon: React.ReactNode;
  systemInstructions: {
    [key in ToolId]?: string;
  }
}

export interface Tool {
  id: ToolId;
  name: string;
  icon: React.ReactNode;
  component: React.FC<{ activeProfile: ProfileId }>;
  description?: string;
  isPro?: boolean;
}

export interface Citation {
  uri: string;
  title: string;
}