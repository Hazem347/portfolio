"use client";

import { useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";

/**
 * Reference: Aurora / Glassmorphism Blob Background
 * A persistent, GPU-cheap shader background featuring slow-moving gradient blobs.
 * Designed specifically to sit behind the .glass-panel CSS utility.
 */

const fragmentShader = `
uniform float uTime;
uniform float uScroll;
uniform vec2 uResolution;
varying vec2 vUv;

// Simplex 3D Noise for organic flow
vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
vec4 permute(vec4 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
float snoise(vec3 v){ 
  const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i  = floor(v + dot(v, C.yyy) );
  vec3 x0 = v - i + dot(i, C.xxx) ;

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );

  vec3 x1 = x0 - i1 + 1.0 * C.xxx;
  vec3 x2 = x0 - i2 + 2.0 * C.xxx;
  vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;

  i = mod(i, 289.0 ); 
  vec4 p = permute( permute( permute( 
             i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) 
           + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));

  float n_ = 1.0/7.0; // N=7
  vec3  ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z *ns.z);  //  mod(p,N*N)

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_ );    // mod(j,N)

  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );

  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);

  vec4 norm = inversesqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1), 
                                dot(p2,x2), dot(p3,x3) ) );
}

void main() {
  // Normalize UVs keeping aspect ratio in mind (approx)
  vec2 uv = vUv;
  
  float time = uTime * 0.1 + (uScroll * 2.0); // Scroll influences time/flow
  
  // Base background
  vec3 bg = vec3(0.027, 0.027, 0.059); // #07070F
  
  // Generate a few large soft noise fields
  float n1 = snoise(vec3(uv * 1.5, time * 0.2));
  float n2 = snoise(vec3(uv * 2.0 - vec2(time * 0.15), time * 0.3));
  float n3 = snoise(vec3(uv * 1.2 + vec2(time * 0.05), time * 0.1));
  
  // Map noise to colors (soft, blurred blobs)
  vec3 col1 = vec3(0.23, 0.43, 1.0) * smoothstep(0.0, 1.0, n1); // Blue
  vec3 col2 = vec3(0.79, 0.63, 0.35) * smoothstep(0.0, 1.0, n2); // Amber
  vec3 col3 = vec3(0.0, 0.9, 1.0) * smoothstep(0.2, 1.0, n3); // Cyan
  
  // Combine heavily blurred
  vec3 finalColor = bg + (col1 * 0.15) + (col2 * 0.1) + (col3 * 0.12);
  
  // Add a very subtle gradient vignette to darken corners
  float vignette = length(uv - 0.5) * 1.2;
  finalColor = mix(finalColor, bg, vignette);

  gl_FragColor = vec4(finalColor, 1.0);
}
`;

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

function AuroraPlane() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { viewport } = useThree(); // Use viewport to guarantee full horizontal coverage

  useFrame((state) => {
    // Pause math if hidden
    if (typeof document !== 'undefined' && document.hidden) return;
    
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      
      const scrollY = window.scrollY || 0;
      const maxScroll = document.body.scrollHeight - window.innerHeight || 1;
      const targetScroll = scrollY / maxScroll;
      // Smooth lerp
      materialRef.current.uniforms.uScroll.value += (targetScroll - materialRef.current.uniforms.uScroll.value) * 0.05;
    }
  });

  return (
    <mesh ref={meshRef}>
      {/* Explicitly scale the plane to cover the exact viewport width and height */}
      <planeGeometry args={[viewport.width, viewport.height]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{
          uTime: { value: 0 },
          uScroll: { value: 0 },
          uResolution: { value: new THREE.Vector2(1, 1) }
        }}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}

export function WeaveBackground() {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none opacity-80 bg-[#07070F]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent-blue/10 via-[#07070F] to-[#07070F] -z-10" />
      <Canvas
        camera={{ position: [0, 0, 1] }} // Perspective camera is fine when plane scales to viewport
        gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
        dpr={[1, 1.5]}
        className="w-full h-full motion-reduce:hidden"
      >
        <AuroraPlane />
      </Canvas>
    </div>
  );
}
