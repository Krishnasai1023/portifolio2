import Image from "next/image";
import Link from "next/link";

type ProjectCardProps = {
  src: string;
  title: string;
  description: string;
  link?: string;
};

export const ProjectCard = ({
  src,
  title,
  description,
  link,
}: ProjectCardProps) => {
  const content = (
    <>
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/20">
        <Image
          src={src}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="relative p-5">
        <h1 className="text-2xl font-semibold text-white">{title}</h1>
        <p className="mt-3 text-gray-300 leading-7">{description}</p>
      </div>
    </>
  );

  const containerClassName =
    "group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-xl shadow-black/20 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40";

  if (!link) {
    return <article className={containerClassName}>{content}</article>;
  }

  return (
    <Link
      href={link}
      target="_blank"
      rel="noreferrer noopener"
      className={containerClassName}
    >
      {content}
    </Link>
  );
};
