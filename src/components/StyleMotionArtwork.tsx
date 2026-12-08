import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, Play } from 'lucide-react';
import { StyleEntry } from '../types/style';
import { useI18n } from '../i18n/I18nContext';

interface StyleMotionArtworkProps {
  style: StyleEntry;
  aspectClass?: string;
  interactiveDepth?: boolean;
  alwaysAnimate?: boolean;
  showBadges?: boolean;
}

/**
 * WebGL 2.5D Depth-Map Parallax Canvas (used when a Depth-Anything-V2 depth map is available)
 */
const DepthParallaxCanvas: React.FC<{
  imageUrl: string;
  depthUrl: string;
  pointer: { x: number; y: number };
  active: boolean;
}> = ({ imageUrl, depthUrl, pointer, active }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef(pointer);
  const activeRef = useRef(active);
  const [ready, setReady] = useState(false);

  pointerRef.current = pointer;
  activeRef.current = active;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { antialias: true, preserveDrawingBuffer: false });
    if (!gl) return;

    let cancelled = false;
    let rafId = 0;

    const vsSrc = `
      attribute vec2 a_pos;
      varying vec2 v_uv;
      void main() {
        v_uv = vec2((a_pos.x + 1.0) * 0.5, 1.0 - (a_pos.y + 1.0) * 0.5);
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `;
    const fsSrc = `
      precision mediump float;
      uniform sampler2D u_img;
      uniform sampler2D u_depth;
      uniform vec2 u_offset;
      varying vec2 v_uv;
      void main() {
        float depth = texture2D(u_depth, v_uv).r;
        // Scale slightly inward so parallax edges never reveal seams
        vec2 centered = (v_uv - 0.5) * 0.94 + 0.5;
        vec2 displaced = centered + u_offset * (depth - 0.45) * 0.036;
        gl_FragColor = texture2D(u_img, clamp(displaced, 0.002, 0.998));
      }
    `;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    };

    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const loadTex = (url: string, unit: number) =>
      new Promise<WebGLTexture>((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          if (cancelled) return;
          const tex = gl.createTexture();
          if (!tex) return reject(new Error('tex'));
          gl.activeTexture(gl.TEXTURE0 + unit);
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
          resolve(tex);
        };
        img.onerror = reject;
        img.src = url;
      });

    Promise.all([loadTex(imageUrl, 0), loadTex(depthUrl, 1)])
      .then(() => {
        if (cancelled) return;
        gl.uniform1i(gl.getUniformLocation(prog, 'u_img'), 0);
        gl.uniform1i(gl.getUniformLocation(prog, 'u_depth'), 1);
        const uOffset = gl.getUniformLocation(prog, 'u_offset');
        setReady(true);

        let curX = 0;
        let curY = 0;
        const start = performance.now();

        const render = (now: number) => {
          if (cancelled) return;
          const t = (now - start) / 1000;
          const autoX = Math.sin(t * 0.85) * 0.55;
          const autoY = Math.cos(t * 0.65) * 0.35;
          const targetX = activeRef.current ? pointerRef.current.x : autoX;
          const targetY = activeRef.current ? pointerRef.current.y : autoY;
          curX += (targetX - curX) * 0.08;
          curY += (targetY - curY) * 0.08;

          gl.viewport(0, 0, canvas.width, canvas.height);
          gl.uniform2f(uOffset, curX, curY);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
          rafId = requestAnimationFrame(render);
        };
        rafId = requestAnimationFrame(render);
      })
      .catch(() => {
        // Fallback silently to standard <img>
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [imageUrl, depthUrl]);

  return (
    <canvas
      ref={canvasRef}
      width={960}
      height={720}
      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
        ready ? 'opacity-100' : 'opacity-0'
      }`}
    />
  );
};

/**
 * Curatorial Visual DNA Specimen Plate for styles awaiting batch Colab image generation
 */
const SpecimenPlate: React.FC<{ style: StyleEntry; hovered: boolean }> = ({ style, hovered }) => {
  const [c0, c1, c2, c3, c4] = style.palette;
  return (
    <div
      className="relative h-full w-full overflow-hidden select-none"
      style={{
        background: `radial-gradient(circle at 75% 24%, ${c3}cc 0%, ${c1}ee 48%, ${c0} 100%)`,
      }}
    >
      {/* Subtle geometric atmospheric wash */}
      <div
        className="absolute inset-0 transition-transform duration-700"
        style={{
          transform: hovered ? 'scale(1.06)' : 'scale(1)',
          background: `linear-gradient(155deg, ${c2}55 0%, transparent 55%, ${c4}44 100%)`,
        }}
      />

      {/* Minimalist unified benchmark scene SVG silhouette (Bridge + Stream + Cottage + Willow + Cat) */}
      <svg
        viewBox="0 0 400 300"
        className="absolute inset-0 h-full w-full opacity-90 transition-transform duration-700"
        style={{ transform: hovered ? 'scale(1.04) translateY(-2px)' : 'scale(1)' }}
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Distant misty peaks */}
        <path
          d="M0 190 Q70 115 155 155 T310 130 T400 175 L400 300 L0 300 Z"
          fill={c1}
          fillOpacity="0.45"
        />
        <path
          d="M0 210 Q110 150 220 185 T400 165 L400 300 L0 300 Z"
          fill={c0}
          fillOpacity="0.4"
        />
        {/* Twilight sun/moon halo */}
        <circle cx="292" cy="76" r="34" fill={c3} fillOpacity="0.35" />
        <circle cx="292" cy="76" r="16" fill={c4} fillOpacity="0.72" />

        {/* Stream */}
        <path
          d="M0 250 Q140 220 230 245 T400 238 L400 300 L0 300 Z"
          fill={c2}
          fillOpacity="0.65"
        />

        {/* Stone arch bridge */}
        <path
          d="M42 238 Q165 162 288 238 L288 256 Q165 186 42 256 Z"
          fill={c0}
          fillOpacity="0.82"
        />
        <path
          d="M65 236 Q165 174 265 236"
          stroke={c4}
          strokeWidth="2.5"
          strokeOpacity="0.6"
          fill="none"
        />

        {/* Cottage with warm glowing window */}
        <g transform="translate(278, 174)">
          <polygon points="0,24 28,0 56,24" fill={c0} fillOpacity="0.88" />
          <rect x="6" y="24" width="44" height="32" fill={c0} fillOpacity="0.82" />
          <rect x="21" y="33" width="14" height="14" rx="1.5" fill={c3} />
          <circle cx="28" cy="40" r="16" fill={c3} fillOpacity="0.28" />
        </g>

        {/* Weeping willow silhouette on right */}
        <path
          d="M358 242 Q352 170 368 122 M368 122 Q334 148 332 198 M368 122 Q352 155 352 204 M368 122 Q382 152 384 198"
          stroke={c0}
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
          opacity="0.78"
        />

        {/* Traveler & tiny curious cat on bridge */}
        <circle cx="152" cy="183" r="4.5" fill={c4} fillOpacity="0.92" />
        <path d="M145 203 Q152 188 159 203 Z" fill={c0} fillOpacity="0.92" />
        <circle cx="173" cy="197" r="3" fill={c4} fillOpacity="0.95" />
        <path d="M170 203 Q173 198 176 203" stroke={c4} strokeWidth="2.5" fill="none" />
      </svg>

      {/* Palette specimen DNA strip at bottom */}
      <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
        <div className="flex items-center gap-1 rounded-full bg-black/40 px-2 py-1 backdrop-blur-md border border-white/15">
          {style.palette.map((hex, i) => (
            <span
              key={i}
              className="h-2.5 w-2.5 rounded-full border border-white/30"
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>
        <span className="rounded-full bg-black/45 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-white/90 backdrop-blur-md border border-white/15">
          DNA Specimen
        </span>
      </div>
    </div>
  );
};

export const StyleMotionArtwork: React.FC<StyleMotionArtworkProps> = ({
  style,
  aspectClass = 'aspect-[4/3]',
  interactiveDepth = false,
  alwaysAnimate = false,
  showBadges = true,
}) => {
  const { t, getStyleYearLabel } = useI18n();
  const [hovered, setHovered] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [imgError, setImgError] = useState(false);

  const isAnimating = alwaysAnimate || hovered;
  const showRealImage = style.hasImage && !imgError;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({ x: nx, y: ny });
  };

  const tiltTransform =
    isAnimating && showRealImage && !interactiveDepth
      ? `perspective(900px) rotateX(${(-pointer.y * 3.5).toFixed(2)}deg) rotateY(${(pointer.x * 4.5).toFixed(2)}deg) scale(1.045)`
      : undefined;

  return (
    <div
      className={`group relative w-full ${aspectClass} overflow-hidden bg-[#181715]`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setPointer({ x: 0, y: 0 });
      }}
      onMouseMove={handleMove}
    >
      {showRealImage ? (
        <>
          <img
            src={style.imagePath}
            alt={`${style.nameZh} (${style.nameEn})`}
            loading="lazy"
            onError={() => setImgError(true)}
            className={`h-full w-full object-cover transition-transform duration-500 ease-out ${
              isAnimating && !hovered ? 'animate-ken-burns' : ''
            }`}
            style={{ transform: tiltTransform }}
          />

          {/* True WebGL 2.5D Depth Map Parallax when depth map exists */}
          {interactiveDepth && style.hasDepth && (
            <DepthParallaxCanvas
              imageUrl={style.imagePath}
              depthUrl={style.depthPath}
              pointer={pointer}
              active={hovered}
            />
          )}

          {/* True AI Looping Video when generated */}
          {style.hasVideo && isAnimating && (
            <video
              src={style.videoPath}
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}

          {/* Style-specific 60fps ambient shader-like overlay */}
          {isAnimating && (
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {style.motionPreset === 'gold-shimmer' && (
                <div
                  className="animate-gold-sweep absolute inset-y-0 -left-1/2 w-1/2"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent 0%, rgba(255,232,163,0.34) 50%, transparent 100%)',
                  }}
                />
              )}
              {style.motionPreset === 'ink-flow' && (
                <div
                  className="animate-ink-drift absolute inset-0 mix-blend-soft-light"
                  style={{
                    background:
                      'radial-gradient(ellipse at 30% 40%, rgba(255,255,255,0.32), transparent 65%), radial-gradient(ellipse at 75% 65%, rgba(160,190,200,0.22), transparent 60%)',
                  }}
                />
              )}
              {style.motionPreset === 'neon-scan' && (
                <div className="animate-scanlines absolute inset-0 opacity-75" />
              )}
              {style.motionPreset === 'film-grain' && (
                <div className="animate-film-grain absolute inset-0 mix-blend-overlay" />
              )}
              {(style.motionPreset === 'glass-refract' || style.motionPreset === 'cel-breeze') && (
                <div
                  className="animate-gold-sweep absolute inset-y-0 -left-1/2 w-2/3"
                  style={{
                    background:
                      style.motionPreset === 'glass-refract'
                        ? 'linear-gradient(100deg, transparent 0%, rgba(168,230,255,0.28) 48%, rgba(247,200,255,0.22) 60%, transparent 100%)'
                        : 'linear-gradient(100deg, transparent 0%, rgba(255,244,214,0.26) 50%, transparent 100%)',
                  }}
                />
              )}
            </div>
          )}
        </>
      ) : (
        <SpecimenPlate style={style} hovered={hovered} />
      )}

      {/* Top badges */}
      {showBadges && (
        <div className="pointer-events-none absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5">
          <span
            dir="ltr"
            className="min-w-0 max-w-[44%] truncate whitespace-nowrap rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-medium tracking-wide text-white/95 backdrop-blur-md border border-white/15"
          >
            {getStyleYearLabel(style)}
          </span>
          <div className="flex shrink-0 items-center gap-1">
            {style.hasVideo && (
              <span className="inline-flex shrink-0 whitespace-nowrap items-center gap-1 rounded-full bg-emerald-500/85 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md">
                <Play className="h-2.5 w-2.5 fill-current" /> {t.badgeAiVideo}
              </span>
            )}
            {style.hasDepth && !style.hasVideo && (
              <span className="inline-flex shrink-0 whitespace-nowrap items-center gap-1 rounded-full bg-indigo-500/80 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md">
                {t.badgeDepth}
              </span>
            )}
            {style.flagship && showRealImage && (
              <span className="inline-flex shrink-0 whitespace-nowrap items-center gap-1 rounded-full bg-amber-500/90 px-2 py-0.5 text-[10px] font-semibold text-black backdrop-blur-md">
                <Sparkles className="h-2.5 w-2.5" /> {t.badgeFlagship}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
