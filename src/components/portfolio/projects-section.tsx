"use client";

import { Suspense, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  OrbitControls,
  Stars,
} from "@react-three/drei";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, ArrowUpRight, Cpu, Workflow, Palette, BrainCircuit } from "lucide-react";
import { projects, type ProjectItem } from "@/lib/data/portfolio";
import { SectionHeader, SectionWrapper } from "./section-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// Positions for 9 crystals on two orbital rings + 1 central floating one.
function orbitalPositions(count: number): THREE.Vector3[] {
  const positions: THREE.Vector3[] = [];
  for (let i = 0; i < count; i++) {
    const t = i / count;
    const ring = i < 6 ? 0 : 1; // 6 inner, 3 outer
    const ringCount = ring === 0 ? 6 : 3;
    const ringIndex = ring === 0 ? i : i - 6;
    const angle = (ringIndex / ringCount) * Math.PI * 2 + t * 0.6;
    const radius = ring === 0 ? 3.0 : 4.6;
    const y = ring === 0 ? Math.sin(t * Math.PI * 4) * 0.6 : Math.cos(angle) * 0.8 + 0.4;
    positions.push(
      new THREE.Vector3(
        Math.cos(angle) * radius,
        y,
        Math.sin(angle) * radius
      )
    );
  }
  return positions;
}

interface CrystalProps {
  project: ProjectItem;
  position: THREE.Vector3;
  index: number;
  onHover: (p: ProjectItem | null) => void;
  onSelect: (p: ProjectItem) => void;
}

function Crystal({ project, position, index, onHover, onSelect }: CrystalProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const color = new THREE.Color(project.color);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.4;
      meshRef.current.rotation.x += delta * 0.15;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y -= delta * 0.6;
      wireRef.current.rotation.z += delta * 0.2;
    }
  });

  const scale = 0.55 + (index % 3) * 0.08;

  return (
    <group position={position}>
      <Float
        speed={1.6 + (index % 3) * 0.3}
        rotationIntensity={0.4}
        floatIntensity={0.9}
      >
        {/* solid crystal */}
        <mesh
          ref={meshRef}
          onPointerOver={(e) => {
            e.stopPropagation();
            onHover(project);
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            onHover(null);
            document.body.style.cursor = "auto";
          }}
          onPointerDown={(e) => {
            e.stopPropagation();
            onSelect(project);
          }}
          scale={scale}
        >
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.5}
            metalness={0.6}
            roughness={0.15}
            transparent
            opacity={0.78}
          />
        </mesh>
        {/* wireframe halo */}
        <mesh ref={wireRef} scale={scale * 1.25}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial
            color={color}
            wireframe
            transparent
            opacity={0.35}
          />
        </mesh>
        {/* inner glow point */}
        <mesh scale={scale * 0.35}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshBasicMaterial color={color} transparent opacity={0.9} />
        </mesh>
      </Float>
    </group>
  );
}

function CentralCore() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.25;
      ref.current.rotation.x += delta * 0.1;
    }
  });
  return (
    <mesh ref={ref}>
      <octahedronGeometry args={[0.7, 0]} />
      <meshStandardMaterial
        color="#a855f7"
        emissive="#a855f7"
        emissiveIntensity={0.7}
        metalness={0.8}
        roughness={0.2}
        wireframe={false}
      />
    </mesh>
  );
}

function CrystalScene({
  onHover,
  onSelect,
}: {
  onHover: (p: ProjectItem | null) => void;
  onSelect: (p: ProjectItem) => void;
}) {
  const positions = useMemo(() => orbitalPositions(projects.length), []);

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[6, 6, 6]} intensity={2.4} color="#22d3ee" />
      <pointLight position={[-6, -4, -4]} intensity={2} color="#a855f7" />
      <pointLight position={[0, 0, 0]} intensity={1.2} color="#ec4899" />

      <Stars
        radius={50}
        depth={50}
        count={1500}
        factor={3}
        saturation={0.4}
        fade
        speed={0.6}
      />

      <group rotation={[0.15, 0, 0]}>
        <CentralCore />
        {projects.map((p, i) => (
          <Crystal
            key={p.id}
            project={p}
            position={positions[i]}
            index={i}
            onHover={onHover}
            onSelect={onSelect}
          />
        ))}
      </group>
    </>
  );
}

export function ProjectsSection() {
  const [hovered, setHovered] = useState<ProjectItem | null>(null);
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  return (
    <SectionWrapper id="projects" className="relative">
      <SectionHeader
        eyebrow="Showcase"
        title="Projects — Orbital Map"
        description="Each crystal is a project. Drag to orbit the scene, hover a crystal to preview, click to open the case study."
      />

      {/* 3D viewport */}
      <div className="mt-12 relative rounded-3xl overflow-hidden glass-card holo-border">
        <div className="absolute inset-0 grid-overlay opacity-30 pointer-events-none" />
        <div
          className="absolute top-4 left-4 z-10 flex items-center gap-2 text-xs font-mono text-muted-foreground"
          aria-live="polite"
        >
          <span className="h-2 w-2 rounded-full bg-[var(--holo-cyan)] animate-pulse" />
          {hovered ? (
            <span className="text-foreground">
              <span className="text-[var(--holo-cyan)]">{hovered.category}</span>
              {" · "}
              {hovered.title}
            </span>
          ) : (
            <span>Hover a crystal · drag to orbit · click for details</span>
          )}
        </div>

        <div className="absolute top-4 right-4 z-10 flex flex-wrap gap-2 justify-end max-w-[60%]">
          <LegendDot color="#a855f7" label="Machine Learning" />
          <LegendDot color="#ec4899" label="Robotics" />
          <LegendDot color="#10b981" label="Automation" />
          <LegendDot color="#f43f5e" label="Branding" />
        </div>

        <div className="h-[460px] sm:h-[560px] w-full">
          <Canvas
            camera={{ position: [0, 1.5, 9], fov: 50 }}
            dpr={[1, 1.8]}
            gl={{ antialias: true, alpha: true }}
          >
            <Suspense fallback={null}>
              <CrystalScene onHover={setHovered} onSelect={setSelected} />
            </Suspense>
            <OrbitControls
              enablePan={false}
              enableZoom={false}
              autoRotate
              autoRotateSpeed={0.4}
              rotateSpeed={0.6}
              minPolarAngle={Math.PI / 3.5}
              maxPolarAngle={Math.PI / 1.6}
            />
          </Canvas>
        </div>

        {/* fallback / accessibility list */}
        <noscript>
          <ul className="p-6 text-sm">
            {projects.map((p) => (
              <li key={p.id}>
                <strong>{p.title}</strong> — {p.summary}
              </li>
            ))}
          </ul>
        </noscript>
      </div>

      {/* Project grid below the 3D scene — visible on all devices, click-friendly */}
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((p, i) => (
          <motion.button
            key={p.id}
            onClick={() => setSelected(p)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
            whileHover={{ y: -4 }}
            className="text-left glass-card holo-border rounded-2xl group relative overflow-hidden"
          >
            {/* cover image */}
            <div className="relative h-40 overflow-hidden bg-black/40">
              {p.image ? (
                <img
                  src={p.image}
                  alt={`${p.title} — preview`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              ) : (
                <div className="h-full w-full grid place-items-center bg-gradient-to-br from-[var(--holo-purple)]/20 to-[var(--holo-cyan)]/20">
                  <CategoryIcon category={p.category} color={p.color} />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-transparent" />
              <div className="absolute top-2 left-2 flex items-center gap-2">
                <span
                  className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-black/50 backdrop-blur"
                  style={{ color: p.color }}
                >
                  {p.category}
                </span>
              </div>
              <div className="absolute top-2 right-2 font-mono text-[10px] text-muted-foreground bg-black/50 backdrop-blur px-2 py-0.5 rounded">
                {p.year}
              </div>
            </div>
            <div className="relative p-5">
              <div
                className="absolute -top-8 -right-8 h-20 w-20 rounded-full blur-2xl opacity-20 group-hover:opacity-50 transition-opacity"
                style={{ background: p.color }}
              />
              <h3 className="font-display text-base font-semibold leading-snug">
                {p.title}
              </h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed line-clamp-2">
                {p.summary}
              </p>
              <div className="mt-3 flex items-center gap-1.5 text-xs text-[var(--holo-cyan)]">
                <span>Open case</span>
                <ArrowUpRight className="h-3 w-3" />
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Case-study modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] grid place-items-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ type: "spring", damping: 22, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full glass-card holo-border rounded-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto scrollbar-holo"
            >
              <button
                onClick={() => setSelected(null)}
                aria-label="Close"
                className="absolute top-4 right-4 h-9 w-9 rounded-full glass-card grid place-items-center hover:bg-white/10 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-3">
                <div
                  className="h-12 w-12 rounded-xl grid place-items-center"
                  style={{
                    background: `${selected.color}22`,
                    boxShadow: `0 0 24px -4px ${selected.color}`,
                  }}
                >
                  <CategoryIcon category={selected.category} color={selected.color} />
                </div>
                <div>
                  <Badge
                    variant="outline"
                    className="text-[10px] uppercase tracking-wider"
                    style={{
                      color: selected.color,
                      borderColor: `${selected.color}55`,
                    }}
                  >
                    {selected.category} · {selected.year}
                  </Badge>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-semibold">
                    {selected.title}
                  </h3>
                </div>
              </div>

              {/* cover image */}
              {selected.image && (
                <div className="mt-5 relative rounded-xl overflow-hidden glass-card holo-border aspect-video bg-black/40">
                  <img
                    src={selected.image}
                    alt={`${selected.title} — cover`}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
              )}

              {/* metrics strip */}
              {selected.metrics && selected.metrics.length > 0 && (
                <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {selected.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="glass-card rounded-lg p-2.5 text-center"
                    >
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                        {m.label}
                      </p>
                      <p
                        className="mt-1 font-display text-sm font-semibold"
                        style={{ color: selected.color }}
                      >
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <p className="mt-5 text-sm text-muted-foreground leading-relaxed">
                {selected.summary}
              </p>
              <p className="mt-3 text-sm text-foreground/90 leading-relaxed">
                {selected.details}
              </p>

              {/* gallery (extra images) */}
              {selected.gallery && selected.gallery.length > 1 && (
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {selected.gallery.slice(1).map((g, gi) => (
                    <div
                      key={gi}
                      className="relative rounded-lg overflow-hidden glass-card aspect-video bg-black/40"
                    >
                      <img
                        src={g}
                        alt={`${selected.title} — image ${gi + 2}`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-5 flex flex-wrap gap-2">
                {selected.tags.map((t) => (
                  <Badge
                    key={t}
                    variant="outline"
                    className="text-[10px] font-mono uppercase tracking-wider border-white/15 text-muted-foreground"
                  >
                    {t}
                  </Badge>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  asChild
                  className="holo-border holo-glow"
                  style={{
                    background: `${selected.color}33`,
                  }}
                >
                  <a href="#contact" onClick={() => setSelected(null)}>
                    Ask about this project
                  </a>
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setSelected(null)}
                  className="glass-card holo-border"
                >
                  Close
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
      <span
        className="h-2 w-2 rounded-full"
        style={{ background: color, boxShadow: `0 0 8px ${color}` }}
      />
      {label}
    </span>
  );
}

function CategoryIcon({
  category,
  color,
}: {
  category: ProjectItem["category"];
  color: string;
}) {
  const map = {
    "Machine Learning": BrainCircuit,
    Robotics: Cpu,
    Branding: Palette,
    Automation: Workflow,
  } as const;
  const Icon = map[category] || Sparkles;
  return <Icon className="h-5 w-5" style={{ color }} />;
}
