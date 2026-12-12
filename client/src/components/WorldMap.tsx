'use client';

import { motion } from 'framer-motion';
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from 'react-simple-maps';

// Natural Earth TopoJSON from official CDN
const GEO_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

// Islamabad, Pakistan coordinates
const LOCATION: [number, number] = [73.0479, 33.6844];

export default function WorldMap() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full h-[320px] rounded-2xl overflow-hidden border border-white/10 bg-[#0d0a1f]/80 cursor-grab active:cursor-grabbing"
    >
      {/* Fuchsia ambient glow behind Pakistan */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: '50%',
          top: '48%',
          transform: 'translate(-50%, -50%)',
          width: 220,
          height: 220,
          background: 'radial-gradient(circle, rgba(217,70,239,0.22) 0%, transparent 70%)',
          borderRadius: '50%',
        }}
      />

      {/* Crisp Location Badge Overlay */}
      <div className="absolute bottom-3 left-3 z-10 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111625]/90 backdrop-blur-md border border-cyan-500/30 shadow-lg pointer-events-none">
        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(232,121,249,0.9)]" />
        <span className="text-[11px] font-bold tracking-wider text-white uppercase">
          Islamabad, Pakistan
        </span>
      </div>

      <ComposableMap
        projection="geoNaturalEarth1"
        projectionConfig={{ scale: 1150, center: [70.5, 31] }}
        style={{ width: '100%', height: '100%' }}
      >
        <ZoomableGroup center={[70.5, 31]} zoom={1} minZoom={0.5} maxZoom={4}>
          <Geographies geography={GEO_URL}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const isPakistan = geo.properties?.name === 'Pakistan';
                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill={isPakistan ? '#3b165c' : '#161b30'}
                    stroke={isPakistan ? '#e879f9' : '#262d4a'}
                    strokeWidth={isPakistan ? 1.2 : 0.45}
                    style={{
                      default: { outline: 'none' },
                      hover: { outline: 'none', fill: isPakistan ? '#4c1d75' : '#1e2542' },
                      pressed: { outline: 'none' },
                    }}
                  />
                );
              })
            }
          </Geographies>

          {/* Location Marker — Islamabad, Pakistan */}
          <Marker coordinates={LOCATION}>
            {/* Animated pulsing rings */}
            <motion.circle
              r={10}
              fill="rgba(217,70,239,0.18)"
              animate={{ r: [10, 24, 10], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.circle
              r={6}
              fill="rgba(232,121,249,0.28)"
              animate={{ r: [6, 15, 6], opacity: [0.7, 0, 0.7] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 0.35 }}
            />

            {/* Glowing beam */}
            <line
              x1={0} y1={0}
              x2={0} y2={-30}
              stroke="url(#beamGradient)"
              strokeWidth={1.6}
              strokeLinecap="round"
            />

            {/* Core pin dot */}
            <circle r={4} fill="#e879f9" />
            <circle r={2} fill="#ffffff" />

            {/* Crisp location pill above pin */}
            <g transform="translate(0, -48)">
              <rect
                x={-68} y={-15}
                width={136} height={28}
                rx={14} ry={14}
                fill="rgba(17,22,37,0.95)"
                stroke="rgba(232,121,249,0.65)"
                strokeWidth={1.1}
              />
              <text
                textAnchor="middle"
                dominantBaseline="central"
                y={-1}
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  fill: '#f8fafc',
                  fontFamily: 'sans-serif',
                  letterSpacing: '0.04em',
                }}
              >
                Islamabad, PK
              </text>
            </g>

            <defs>
              <linearGradient id="beamGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e879f9" stopOpacity={0} />
                <stop offset="100%" stopColor="#e879f9" stopOpacity={0.95} />
              </linearGradient>
            </defs>
          </Marker>
        </ZoomableGroup>
      </ComposableMap>
    </motion.div>
  );
}
