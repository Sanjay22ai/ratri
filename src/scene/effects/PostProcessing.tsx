import {
  EffectComposer,
  Bloom,
  Vignette,
  N8AO,
} from "@react-three/postprocessing";

export default function PostProcessing() {
  return (
    <EffectComposer multisampling={4}>
      <N8AO
        aoRadius={2.5}
        intensity={1.35}
        distanceFalloff={1.2}
        aoSamples={16}
        denoiseSamples={8}
        denoiseRadius={12}
      />

      <Bloom
        intensity={0.42}
        luminanceThreshold={0.82}
        luminanceSmoothing={0.4}
        mipmapBlur
      />

      <Vignette
        eskil={false}
        offset={0.35}
        darkness={0.68}
      />
    </EffectComposer>
  );
}