"use client";
import { Canvas, extend, type ThreeToJSXElements } from "@react-three/fiber";
import { type FC, useLayoutEffect, useState } from "react";
import WebGPU from "three/examples/jsm/capabilities/WebGPU.js";
import { type WebGPURendererParameters } from "three/src/renderers/webgpu/WebGPURenderer.js";
import * as THREE from "three/webgpu";

const bladeRunner = "/imagen/blade-runner.jpeg";
const myWork = "/imagen/my-work-1.webp";
const myWork2 = "/imagen/my-work-2.webp";
const myWork3 = "/imagen/my-work-3.webp";
const myWork4 = "/imagen/my-work-4.webp";
const myWork5 = "/imagen/my-work-5.webp";
const myWork6 = "/imagen/my-work-6.webp";
const myWork7 = "/imagen/my-work-7.webp";
const coupleCoffee = "/imagen/couple-coffee.jpeg";
const daliParrots = "/imagen/dali-parrots.jpeg";
const deepmind = "/imagen/deepmind.jpeg";
const owl = "/imagen/owl.jpeg";
const scientists = "/imagen/scientists.jpeg";
const utopia = "/imagen/utopia.jpeg";
const yachts = "/imagen/yachts.jpeg";
import CameraControls from "@/imagen/CameraControls";
import ImageRevealPlane from "@/imagen/ImageRevealPlane";
import NotSupported from "@/imagen/NotSupported";

declare module "@react-three/fiber" {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface ThreeElements extends ThreeToJSXElements<typeof THREE> {}
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
extend(THREE as any);

const IMAGE_INTRO_DELAY = 1.78;

type Props = {
  replayTime: string;
  active?: boolean;
};

const Scene: FC<Props> = ({ replayTime, active = true }) => {
  const [isWebGPUSupported, setIsWebGPUSupported] = useState<boolean | null>(
    null
  );

  useLayoutEffect(() => {
    setIsWebGPUSupported(WebGPU.isAvailable());
  }, []);

  if (isWebGPUSupported === null) return null;
  if (isWebGPUSupported === false) return <NotSupported />;

  return (
    <Canvas
      className="absolute inset-0 !h-lvh !w-full"
      camera={{ position: [0, 0, 6], fov: 70, far: 20 }}
      flat={true}
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.5]}
      gl={async (props) => {
        const renderer = new THREE.WebGPURenderer(
          props as WebGPURendererParameters
        );
        await renderer.init();
        return renderer;
      }}
    >
      <color attach="background" args={["#fff"]} />
      <CameraControls />

      {/* Left Top */}
      <ImageRevealPlane
        position={[-4, 3, -1]}
        width={3.8}
        height={3}
        imageSrc={myWork5}
        delay={IMAGE_INTRO_DELAY + 0.16}
        replayTime={replayTime}
      />
      {/* Top */}
      <ImageRevealPlane
        position={[1, 3, 0]}
        width={2.4}
        height={3.2}
        imageSrc={myWork6}
        delay={IMAGE_INTRO_DELAY + 0.12}
        replayTime={replayTime}
      />
      <ImageRevealPlane
        position={[6, 3.5, -3]}
        width={4}
        height={4}
        isBlurred={true}
        imageSrc={myWork4}
        delay={IMAGE_INTRO_DELAY + 0.2}
        replayTime={replayTime}
      />
      {/* Right */}
      <ImageRevealPlane
        position={[5, -0.25, 0]}
        width={3.5}
        height={2.5}
        imageSrc={myWork3}
        delay={IMAGE_INTRO_DELAY}
        replayTime={replayTime}
      />
      {/* Left */}
      <ImageRevealPlane
        position={[-4, -2, -0.5]}
        width={2.8}
        height={2.8}
        imageSrc={myWork}
        delay={IMAGE_INTRO_DELAY + 0.48}
        replayTime={replayTime}
      />
      <ImageRevealPlane
        position={[-6.5, -4, -2]}
        width={6}
        height={4}
        isBlurred={true}
        imageSrc={myWork7}
        delay={IMAGE_INTRO_DELAY + 0.3}
        replayTime={replayTime}
      />
      {/* Bottom */}
      <ImageRevealPlane
        position={[1, -3.8, -1]}
        width={4.5}
        height={3}
        imageSrc={myWork2}
        delay={IMAGE_INTRO_DELAY + 0.6}
        replayTime={replayTime}
      />
</Canvas>
  );
};

export default Scene;
