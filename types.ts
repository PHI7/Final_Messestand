import React from 'react';

export interface SectionData {
  id: string;
  title: string;
  subtitle?: string;
  content: string;
  icon?: React.ElementType;
  highlight?: string;
}

export interface AnimationProps {
  initial: object;
  whileInView: object;
  viewport: object;
  transition: object;
}