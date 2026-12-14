'use client';

import { ReactNode } from 'react';
import Tilt from 'react-parallax-tilt';

interface SoftTiltCardProps {
  children: ReactNode;
  className?: string;
}

export default function SoftTiltCard({ children, className = '' }: SoftTiltCardProps) {
  return (
    <Tilt
      tiltMaxAngleX={6}
      tiltMaxAngleY={6}
      perspective={1200}
      transitionSpeed={1200}
      scale={1.01}
      glareEnable={true}
      glareMaxOpacity={0.12}
      glareColor="#D99A20"
      glarePosition="all"
      className={className}
    >
      {children}
    </Tilt>
  );
}
