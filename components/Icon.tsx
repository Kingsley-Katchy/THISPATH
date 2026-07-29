"use client";

import { useEffect, useRef } from "react";

interface IconProps {
  icon: string;
  className?: string;
  width?: number | string;
  height?: number | string;
}

export default function Icon({ icon, className = "", width = 24, height = 24 }: IconProps) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    // Load the icon from iconify
    const fetchIcon = async () => {
      try {
        const response = await fetch(`https://api.iconify.design/${icon}.svg`);
        if (response.ok) {
          const svg = await response.text();
          if (ref.current) {
            ref.current.innerHTML = svg;
          }
        }
      } catch (error) {
        console.error("Failed to load icon:", icon);
      }
    };

    if (icon) {
      fetchIcon();
    }
  }, [icon]);

  return (
    <svg
      ref={ref}
      className={className}
      width={width}
      height={height}
      viewBox="0 0 24 24"
    />
  );
}
