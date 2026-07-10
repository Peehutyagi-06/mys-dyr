import { useEffect, useRef } from "react";

function ScrollReveal({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("show");
        }
      },
      {
        threshold: 0.15,
      }
    );

    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return <div ref={ref} className="hidden">{children}</div>;
}

export default ScrollReveal;