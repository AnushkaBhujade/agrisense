"use client"

export default function AnimatedWrapper({
  children,
  animation = "animate-slideUp",
  delay = ""
}: {
  children: React.ReactNode
  animation?: string
  delay?: string
}) {
  return (
    <div className={animation} style={delay ? { animationDelay: delay } : {}}>
      {children}
    </div>
  )
}