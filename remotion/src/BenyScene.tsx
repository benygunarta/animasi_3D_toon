// Adaptor Remotion jalur A: scene Three.js kita dirender manual ke canvas WebGL
// (controller yang sama dengan pipeline PNG/ffmpeg), lalu canvas itu disalin ke
// <canvas> 2D yang menjadi isi komposisi pada setiap frame.
// Waktu selalu dari useCurrentFrame() -> t = frame/fps (tidak pernah dari jam dinding).
import React, { useEffect, useRef, useState } from 'react';
import { useCurrentFrame, useVideoConfig, delayRender, continueRender } from 'remotion';
// @ts-ignore - modul JS murni dari folder renderer (tanpa deklarasi tipe)
import { createSceneController } from '../../renderer/src/controller.js';

export const BenyScene: React.FC<{ scene: any }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const readyRef = useRef(false);
  const [delayHandle] = useState(() => delayRender());
  const [controller] = useState(() => createSceneController(scene));

  useEffect(() => {
    controller.setTime(frame / fps);
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(controller.canvas, 0, 0);
    }
    if (!readyRef.current) {
      readyRef.current = true;
      continueRender(delayHandle);
    }
  }, [frame, fps, width, height, controller, delayHandle]);

  useEffect(() => {
    return () => {
      controller.dispose();
    };
  }, [controller]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{ width: '100%', height: '100%', display: 'block', backgroundColor: '#090d16' }}
    />
  );
};
