"use client";

import React from 'react';
import { motion, Variants } from 'framer-motion';

const NeicoAnimacionFinal = () => {
  const word = ["N", "e", "i", "c", "o"];
  
  // Posiciones X ajustadas para el nuevo tamaño de letra (más juntas)
  const letterPositions = [0, 63, 110, 133, 183]; 

  const totalDuration = 8; 

  // --- SECUENCIA DE TIEMPOS ---
  // Mismos tiempos: Desaparece relleno -> Desaparece borde -> Pausa -> Aparece borde -> Aparece relleno

  // Variantes para el Relleno (Fill)
  const fillVariants: Variants = {
    initial: { 
      opacity: 1, 
      scale: 1 
    },
    animate: (i: number) => ({
      opacity: [1, 1, 0, 0, 0, 1], 
      scale:   [1, 1, 0.8, 0.8, 0.8, 1],
      transition: {
        duration: totalDuration,
        times: [0, 0.2, 0.35, 0.65, 0.85, 1],
        delay: i * 0.1,
        ease: "easeInOut",
        repeat: 0, // Se ejecuta una vez y se queda fijo
      },
    }),
  };

  // Variantes para el Contorno (Stroke)
  const strokeVariants: Variants = {
    initial: { 
      pathLength: 1, 
      opacity: 1 
    },
    animate: (i: number) => ({
      pathLength: [1, 1, 1, 0, 0, 1, 1], 
      opacity:    [1, 1, 1, 1, 0, 1, 1],
      transition: {
        duration: totalDuration,
        times: [0, 0.2, 0.35, 0.55, 0.60, 0.85, 1],
        delay: i * 0.1,
        ease: "easeInOut",
        repeat: 0, // Se ejecuta una vez y se queda fijo
      },
    }),
  };

  return (
    <div className="flex items-center justify-center w-full min-h-[300px] bg-transparent">
      <svg
        width="200"   // Ancho total reducido para ajustar al nuevo tamaño
        height="100"  // Altura reducida
        viewBox="0 0 240 100"
        className="overflow-visible drop-shadow-xl"
      >
        <defs>
          <linearGradient id="neico-gradient-final" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#FF7F50" />
          </linearGradient>
        </defs>

        <g className="font-bold" style={{ fontFamily: 'inherit' }}>
          {word.map((letter, i) => (
            <g key={i}>
              {/* CAPA 1: RELLENO (Fondo) */}
              <motion.text
                x={letterPositions[i]}
                y="80" // Posición Y ajustada
                fontSize="90" // Tamaño reducido (antes 110)
                fill="url(#neico-gradient-final)"
                stroke="none"
                variants={fillVariants}
                initial="initial"
                animate="animate"
                custom={i}
                style={{ 
                  transformBox: "fill-box", 
                  transformOrigin: "center" 
                }}
              >
                {letter}
              </motion.text>

              {/* CAPA 2: CONTORNO (Borde Fino) */}
              <motion.text
                x={letterPositions[i]}
                y="80" // Posición Y ajustada
                fontSize="90" // Tamaño reducido
                fill="transparent"
                stroke="url(#neico-gradient-final)"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                variants={strokeVariants}
                initial="initial"
                animate="animate"
                custom={i}
              >
                {letter}
              </motion.text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
};

export default NeicoAnimacionFinal;