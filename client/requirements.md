## Packages
framer-motion | For beautiful page transitions and theme animations (floating hearts, fade ins)
react-qr-code | To generate the QR codes for sharing
canvas-confetti | For the birthday celebration effect
@types/canvas-confetti | TypeScript definitions for confetti

## Notes
- Tailwind Config needs to support the specific vibrant colors for the themes.
- QR Codes should point to `${window.location.origin}/view/${publicId}`
- Images are not strictly required as we will use CSS gradients and Framer Motion for visuals, but if needed, use Unsplash.
