
export function GradientCircle({
  size = 60,
  className = "",
}: {
  size?: number
  className?: string
}) {
  return (
    <div
      className={`blur-[100px] rounded-full shrink-0 ${className}`}
      style={{
        width: size,
        height: size,
        background:
          "radial-gradient(circle at 30% 30%, #F3D98B 0%, #D9A94D 55%, #B9822E 100%)",
      }}
    />
  )
}
