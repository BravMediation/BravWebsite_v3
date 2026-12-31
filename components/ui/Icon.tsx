import { getImageProps } from "next/image";

/** A one-color icon. Size and color come from the `icon` group in globals.css. */
export default function Icon({ src }: { src: string }) {
  const { props } = getImageProps({ src, alt: "", width: 96, height: 96 });
  const mask = `url("${props.src}") center / contain no-repeat`;
  return <span aria-hidden className="icon" style={{ mask, WebkitMask: mask }} />;
}
