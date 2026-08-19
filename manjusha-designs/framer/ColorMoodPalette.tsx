import React, { useState } from "react"
import { motion } from "framer-motion"
import { addPropertyControls, ControlType } from "framer"

/**
 * MANJUSHA DESIGNS — Interactive Floating Color Vibe Palette for Framer
 */
export default function ColorMoodPalette(props) {
    const { title = "Vibe Palette:" } = props

    const moods = [
        { key: "cobalt", label: "CURIOUS", color: "#0055ff", bg: "#f0f5fe" },
        { key: "purple", label: "CREATIVE", color: "#7928ca", bg: "#f6f2fd" },
        { key: "pink", label: "CHAOTIC", color: "#ff2e93", bg: "#fef4ee" },
        { key: "green", label: "DETAIL-OBSESSED", color: "#10b981", bg: "#f0faf5" },
        { key: "orange", label: "EXPERIMENTAL", color: "#ff7a00", bg: "#fdfae9" },
    ]

    const [activeIdx, setActiveIdx] = useState(1)
    const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)

    const currentMood = hoveredIdx !== null ? moods[hoveredIdx] : moods[activeIdx]

    const handleSelect = (idx: number) => {
        setActiveIdx(idx)
        document.body.style.backgroundColor = moods[idx].bg
    }

    return (
        <div
            style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                padding: "8px 18px",
                backgroundColor: "#ffffff",
                borderRadius: "999px",
                border: "2px solid #181523",
                boxShadow: "4px 4px 0px #181523",
            }}
        >
            <span
                style={{
                    fontFamily: "Space Grotesk, monospace",
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "#5a546d",
                    textTransform: "uppercase",
                }}
            >
                {title}
            </span>

            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                {moods.map((m, idx) => (
                    <motion.button
                        key={m.key}
                        onClick={() => handleSelect(idx)}
                        onMouseEnter={() => setHoveredIdx(idx)}
                        onMouseLeave={() => setHoveredIdx(null)}
                        whileHover={{ scale: 1.3 }}
                        whileTap={{ scale: 0.95 }}
                        style={{
                            width: "24px",
                            height: "24px",
                            borderRadius: "50%",
                            backgroundColor: m.color,
                            border: idx === activeIdx ? "2px solid #181523" : "2px solid white",
                            boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                            cursor: "pointer",
                            padding: 0,
                        }}
                    />
                ))}
            </div>

            <span
                style={{
                    fontFamily: "Caveat, cursive",
                    fontSize: "18px",
                    fontWeight: 700,
                    color: currentMood.color,
                    minWidth: "120px",
                }}
            >
                ★ {currentMood.label}
            </span>
        </div>
    )
}

addPropertyControls(ColorMoodPalette, {
    title: { type: ControlType.String, title: "Title", defaultValue: "Vibe Palette:" },
})
