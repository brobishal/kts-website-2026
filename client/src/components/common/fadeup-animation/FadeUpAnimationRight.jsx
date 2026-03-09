import { useInView } from "react-intersection-observer";
import { useSpring, animated } from "@react-spring/web";

export default function FadeUpAnimationRight({
  children,
  delay = 200,
  duration = 600,
}) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const springStyles = useSpring({
    opacity: inView ? 1 : 0,
    transform: inView ? "translateX(0px)" : "translateX(-50px)",
    config: {
      tension: 120, // lower tension = softer movement
      friction: 20, // higher friction = slower settle
      duration, // optional, overrides tension/friction
    },
    delay: inView ? delay : 0,
  });

  return (
    <animated.div ref={ref} style={springStyles}>
      {children}
    </animated.div>
  );
}
