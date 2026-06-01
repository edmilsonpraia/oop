import Image from "next/image";

type Props = {
  width?: number;
  priority?: boolean;
  className?: string;
};

export function KuendaLogo({ width = 220, priority = false, className }: Props) {
  return (
    <Image
      src="/kuenda-logo.jpeg"
      alt="Kuenda — O seu caminho começa aqui"
      width={width}
      height={width}
      priority={priority}
      className={`select-none ${className ?? ""}`}
    />
  );
}
