import React, { useEffect, useState } from "react"
import { motion, useSpring } from "framer-motion"
import { addPropertyControls, ControlType } from "framer"

/**
 * MANJUSHA DESIGNS — Custom Interactive Cursor Component for Framer
 * Follows cursor with spring physics and morphs labels dynamically.
 */
export default function CustomCursor(props) {
    const { primaryColor = "#7928ca", dotSize = 12, enabled = true } = props

    const mouseX = useSpring(0, { stiffness: 450, damping: 35 })
    const mouseY = useSpring(0, { stiffness: 450, damping: 35 })
    const followerX = useSpring(0, { stiffness: 220, damping: 28 })
    const followerY = useSpring(0, { stiffness: 220, damping: 28 })

    const [label, setLabel] = useState("")
    const [cursorType, setCursorType] = useState("default")

    useEffect(() => {
        if (!enabled || window.matchMedia("(pointer: coarse)").matches) return

        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX)
            mouseY.set(e.clientY)
            followerX.set(e.clientX)
            followerY.set(e.clientY)
        }

        window.addEventListener("mousemove", handleMouseMove)

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement
            const projectEl = target.closest('[data-cursor="project"]')
            const artEl = target.closest('[data-cursor="art"]')
            const diyEl = target.closest('[data-cursor="diy"]')
            const btnEl = target.closest('a, button, [data-cursor="link"]')

            if (projectEl) {
                setCursorType("project")
                setLabel("VIEW ↗")
            } else if (artEl) {
                setCursorType("art")
                setLabel("LOOK")
            } else if (diyEl) {
                setCursorType("diy")
                setLabel("EXPLORE")
            } else if (btnEl) {
                setCursorType("link")
                setLabel("GO →")
            } else {
                setCursorType("default")
                setLabel("")
            }
        }

        window.addEventListener("mouseover", handleMouseOver)

        return () => {
            window.removeEventListener("mousemove", handleMouseMove)
            window.removeEventListener("mouseover", handleMouseOver)
        }
    }, [enabled, mouseX, mouseY, followerX, followerY])

    if (!enabled) return null

    const isHovered = cursorType !== "default"
    const size = isHovered ? (cursorType === "diy" ? 84 : 74) : dotSize
    const bgColor =
        cursorType === "art"
            ? "#ff2e93"
            : cursorType === "diy"
            ? "#10b981"
            : cursorType === "link"
            ? "#181523"
            : primaryColor

    return (
        <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 99999 }}>
            {/* Inner Dot / Label morph */}
            <motion.div
                style={{
                    position: "fixed",
                    x: mouseX,
                    y: mouseY,
                    translateX: "-50%",
                    translateY: "-50%",
                    width: size,
                    height: size,
                    borderRadius: "50%",
                    backgroundColor: bgColor,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: isHovered ? `0 8px 24px rgba(0,0,0,0.25)` : "none",
                    transition: "width 0.25s ease, height 0.25s ease, background-color 0.25s ease",
                }}
            >
                {label && (
                    <span
                        style={{
                            fontFamily: "Space Grotesk, monospace",
                            fontSize: "11px",
                            fontWeight: 800,
                            color: "#ffffff",
                            letterSpacing: "0.05em",
                        }}
                    >
                        {label}
                    </span>
                )}
            </motion.div>

            {/* Trailing Spring Ring */}
            {!isHovered && (
                <motion.div
                    style={{
                        position: "fixed",
                        x: followerX,
                        y: followerY,
                        translateX: "-50%",
                        translateY: "-50%",
                        width: 38,
                        height: 38,
                        borderRadius: "50%",
                        border: `1.5px solid ${primaryColor}`,
                        opacity: 0.5,
                    }}
                />
            )}
        </div>
    )
}

addPropertyControls(CustomCursor, {
    primaryColor: { type: ControlType.Color, title: "Primary Color", defaultValue: "#7928ca" },
    dotSize: { type: ControlType.Number, title: "Dot Size", defaultValue: 12, min: 6, max: 24 },
    enabled: { type: ControlType.Boolean, title: "Enabled", defaultValue: true },
})
