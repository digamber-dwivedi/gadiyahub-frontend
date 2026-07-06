import { FaArrowsAltH, FaLayerGroup, FaMobileAlt, FaPaintRoller, FaPalette } from "react-icons/fa";

export const checks = [
    {
        icon: FaPalette,
        title: "Check Color Shading",
        desc: "Examine the car in sunlight — new paint reflects light differently.",
    },
    {
        icon: FaPaintRoller,
        title: "Surface Texture",
        desc: "Near scratches, the normal grainy pattern of the paint may be disrupted.",
    },
    {
        icon: FaArrowsAltH,
        title: "Panel Gaps",
        desc: "Uneven gaps between doors, hood, or bumpers may indicate repair or realignment.",
    },
    {
        icon: FaMobileAlt,
        title: "Smartphone-Light Test",
        desc: "Shine light from one direction and view from edges — waves or spots on the panel will be visible.",
    },
    {
        icon: FaLayerGroup,
        title: "Paint Thickness Meter (if available)",
        desc: "Extra layers indicate a repair. (Get a professional check at the dealer/service center).",
    },
];