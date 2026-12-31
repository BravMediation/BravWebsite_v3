import type { ReactNode } from "react";

const tones = {
  navy: "bg-brav-navy",
  navyDeep: "bg-brav-navy-deep",
  white: "bg-white",
  sand: "bg-brav-sand",
  sandLight: "bg-brav-sand-light",
};

const widths = { narrow: "max-w-3xl", normal: "max-w-5xl", wide: "max-w-7xl" };

/** Every page section. Spacing, width and text colors come from here and globals.css. */
export default function Section({
  tone,
  width = "normal",
  children,
}: {
  tone: keyof typeof tones;
  width?: keyof typeof widths;
  children: ReactNode;
}) {
  return (
    <section className={`${tones[tone]} section-pad`}>
      <div className={`${widths[width]} mx-auto`}>{children}</div>
    </section>
  );
}
