import Image from "next/image";

type Props = {
  size?: number;
};

export default function BrandMark({ size = 36 }: Props) {
  return (
    <Image
      src="/amon/logoamontransparente.png"
      alt=""
      width={size}
      height={size}
      priority
      aria-hidden="true"
      style={{ display: "block", height: size, width: "auto" }}
    />
  );
}
