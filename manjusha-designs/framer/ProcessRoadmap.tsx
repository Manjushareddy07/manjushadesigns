import React, { useState } from "react"
import { motion } from "framer-motion"
import { addPropertyControls, ControlType } from "framer"

/**
 * MANJUSHA DESIGNS — "From Chaos -> Clarity" Process Roadmap for Framer
 */
export default function ProcessRoadmap(props) {
    const { primaryColor = "#7928ca" } = props

    const steps = [
        {
            num: "01",
            name: "UNDERSTAND",
            icon: "🎯",
            summary: "Deconstruct the core problem, business goals, user context, and hidden assumptions.",
            deliverables: "Problem Statement, Stakeholder Alignment, Success Metrics",
        },
        {
            num: "02",
            name: "RESEARCH",
            icon: "🔍",
            summary: "Listen deeply to real people through qualitative interviews, contextual inquiry, and competitive teardowns.",
            deliverables: "User Interviews, Empathy Maps, Persona Archetypes",
        },
        {
            num: "03",
            name: "DEFINE",
            icon: "🧭",
            summary: "Synthesize findings into actionable insights, clear journeys, and structural Information Architecture.",
            deliverables: "User Journey Maps, IA Tree, User Flows",
        },
        {
            num: "04",
            name: "EXPLORE",
            icon: "✏️",
            summary: "Rapid low-fidelity sketching, diverge without fear, and test multiple layout paradigms.",
            deliverables: "Sketches, Wireframes, Low-Fi Click-Throughs",
        },
        {
            num: "05",
            name: "DESIGN",
            icon: "🎨",
            summary: "Craft pixel-precise visual design systems, typographic scales, and accessible components.",
            deliverables: "Design System, High-Fi Mockups, Interactive States",
        },
        {
            num: "06",
            name: "TEST",
            icon: "🧪",
            summary: "Validate prototypes with real users, measure task success, and gather raw feedback.",
            deliverables: "Usability Testing, Heatmaps, Iteration Log",
        },
        {
            num: "07",
            name: "POLISH",
            icon: "✨",
            summary: "Refine micro-interactions, spring motion curves, and developer design token handoff.",
            deliverables: "Motion Specs, Token Library, Design Handoff",
        },
    ]

    const [activeIdx, setActiveIdx] = useState(0)
    const activeStep = steps[activeIdx]

    return (
        <div style={{ width: "100%", fontFamily: "Plus Jakarta Sans, sans-serif" }}>
            {/* 7-Step Navigation Nodes */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
                    gap: "12px",
                    marginBottom: "24px",
                }}
            >
                {steps.map((step, idx) => {
                    const isActive = idx === activeIdx
                    return (
                        <motion.div
                            key={step.num}
                            onClick={() => setActiveIdx(idx)}
                            whileHover={{ y: -4 }}
                            whileTap={{ scale: 0.98 }}
                            style={{
                                background: isActive ? "#f1e5fc" : "#ffffff",
                                border: "2px solid #181523",
                                borderRadius: "16px",
                                padding: "16px 12px",
                                cursor: "pointer",
                                boxShadow: "4px 4px 0px #181523",
                                transition: "background 0.2s ease",
                            }}
                        >
                            <div
                                style={{
                                    fontFamily: "Space Grotesk, monospace",
                                    fontSize: "12px",
                                    fontWeight: 800,
                                    color: primaryColor,
                                    marginBottom: "4px",
                                }}
                            >
                                {step.num}
                            </div>
                            <div
                                style={{
                                    fontFamily: "Outfit, sans-serif",
                                    fontSize: "15px",
                                    fontWeight: 800,
                                    color: "#181523",
                                }}
                            >
                                {step.name}
                            </div>
                        </motion.div>
                    )
                })}
            </div>

            {/* Dynamic Step Detail Card */}
            <motion.div
                key={activeStep.num}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                style={{
                    background: "#ffffff",
                    border: "2px solid #181523",
                    borderRadius: "24px",
                    padding: "32px",
                    boxShadow: "6px 6px 0px #181523",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "24px",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                    <div
                        style={{
                            fontSize: "36px",
                            background: "#f4effd",
                            width: "72px",
                            height: "72px",
                            borderRadius: "50%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            border: "2px solid #181523",
                        }}
                    >
                        {activeStep.icon}
                    </div>
                    <div>
                        <span
                            style={{
                                fontFamily: "Space Grotesk, monospace",
                                fontSize: "12px",
                                fontWeight: 800,
                                color: primaryColor,
                                textTransform: "uppercase",
                            }}
                        >
                            STAGE {activeStep.num} / 07
                        </span>
                        <h4
                            style={{
                                fontFamily: "Outfit, sans-serif",
                                fontSize: "24px",
                                fontWeight: 900,
                                margin: "4px 0",
                                color: "#181523",
                            }}
                        >
                            {activeStep.name}
                        </h4>
                        <p style={{ fontSize: "15px", color: "#5a546d", maxWidth: "560px", margin: 0 }}>
                            {activeStep.summary}
                        </p>
                    </div>
                </div>

                <div
                    style={{
                        background: "#faf7f2",
                        padding: "16px 20px",
                        borderRadius: "14px",
                        border: "1.5px dashed rgba(24,21,35,0.25)",
                    }}
                >
                    <span
                        style={{
                            fontFamily: "Space Grotesk, monospace",
                            fontSize: "11px",
                            fontWeight: 700,
                            color: "#8b859e",
                            textTransform: "uppercase",
                            display: "block",
                            marginBottom: "4px",
                        }}
                    >
                        Key Deliverables
                    </span>
                    <strong style={{ fontFamily: "Outfit, sans-serif", fontSize: "14px", color: "#181523" }}>
                        {activeStep.deliverables}
                    </strong>
                </div>
            </motion.div>
        </div>
    )
}

addPropertyControls(ProcessRoadmap, {
    primaryColor: { type: ControlType.Color, title: "Primary Color", defaultValue: "#7928ca" },
})
