import React, { useState, useRef, useCallback } from "react"
import { addPropertyControls, ControlType } from "framer"

/**
 * MANJUSHA DESIGNS — Interactive Before / After Comparison Slider for Framer
 */
export default function BeforeAfterSlider(props) {
    const {
        beforeImage = "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
        afterImage = "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
        beforeLabel = "LEGACY BEFORE",
        afterLabel = "REDESIGNED AFTER",
        initialPosition = 50,
        borderRadius = 20,
        handleColor = "#181523",
    } = props

    const [position, setPosition] = useState(initialPosition)
    const [isDragging, setIsDragging] = useState(false)
    const containerRef = useRef<HTMLDivElement>(null)

    const handleMove = useCallback((clientX: number) => {
        if (!containerRef.current) return
        const rect = containerRef.current.getBoundingClientRect()
        let x = clientX - rect.left
        if (x < 0) x = 0
        if (x > rect.width) x = rect.width
        const pct = (x / rect.width) * 100
        setPosition(pct)
    }, [])

    const handleMouseDown = () => setIsDragging(true)
    const handleMouseUp = () => setIsDragging(false)
    const handleMouseMove = (e: React.MouseEvent) => {
        if (isDragging) handleMove(e.clientX)
    }

    const handleTouchMove = (e: React.TouchEvent) => {
        if (e.touches[0]) handleMove(e.touches[0].clientX)
    }

    return (
        <div
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                minHeight: "420px",
                borderRadius: `${borderRadius}px`,
                overflow: "hidden",
                border: "2px solid #181523",
                boxShadow: "0 12px 36px rgba(24, 21, 35, 0.12)",
                cursor: "ew-resize",
                userSelect: "none",
            }}
        >
            {/* After Image (Full width background) */}
            <img
                src={afterImage}
                alt="After"
                style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    pointerEvents: "none",
                }}
            />
            <span
                style={{
                    position: "absolute",
                    top: "16px",
                    right: "16px",
                    background: "#7928ca",
                    color: "white",
                    padding: "6px 14px",
                    borderRadius: "999px",
                    fontFamily: "Space Grotesk, sans-serif",
                    fontSize: "12px",
                    fontWeight: 800,
                    zIndex: 5,
                }}
            >
                ✨ {afterLabel}
            </span>

            {/* Before Image (Clipped overlay) */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    clipPath: `inset(0 calc(100% - ${position}%) 0 0)`,
                    pointerEvents: "none",
                }}
            >
                <img
                    src={beforeImage}
                    alt="Before"
                    style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        filter: "grayscale(70%) sepia(20%)",
                    }}
                />
            </div>
            <span
                style={{
                    position: "absolute",
                    top: "16px",
                    left: "16px",
                    background: "rgba(24, 21, 35, 0.9)",
                    color: "white",
                    padding: "6px 14px",
                    borderRadius: "999px",
                    fontFamily: "Space Grotesk, sans-serif",
                    fontSize: "12px",
                    fontWeight: 800,
                    zIndex: 5,
                }}
            >
                🕰 {beforeLabel}
            </span>

            {/* Divider Handle Line */}
            <div
                style={{
                    position: "absolute",
                    top: 0,
                    bottom: 0,
                    left: `${position}%`,
                    width: "4px",
                    backgroundColor: "#ffffff",
                    boxShadow: "0 0 12px rgba(0,0,0,0.35)",
                    transform: "translateX(-50%)",
                    zIndex: 10,
                    pointerEvents: "none",
                }}
            >
                <div
                    style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        width: "44px",
                        height: "44px",
                        borderRadius: "50%",
                        backgroundColor: handleColor,
                        color: "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "14px",
                        fontWeight: 900,
                        boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                        border: "2px solid white",
                    }}
                >
                    ↔
                </div>
            </div>
        </div>
    )
}

addPropertyControls(BeforeAfterSlider, {
    beforeImage: { type: ControlType.Image, title: "Before Image" },
    afterImage: { type: ControlType.Image, title: "After Image" },
    beforeLabel: { type: ControlType.String, title: "Before Label", defaultValue: "LEGACY BEFORE" },
    afterLabel: { type: ControlType.String, title: "After Label", defaultValue: "REDESIGNED AFTER" },
    initialPosition: { type: ControlType.Number, title: "Initial %", defaultValue: 50, min: 0, max: 100 },
    borderRadius: { type: ControlType.Number, title: "Border Radius", defaultValue: 20, min: 0, max: 40 },
    handleColor: { type: ControlType.Color, title: "Handle Color", defaultValue: "#181523" },
})
