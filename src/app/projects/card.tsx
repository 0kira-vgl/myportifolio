import Image, { ImageProps } from "next/image";
import { ReactNode } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { DemoButton, RepositoryButton, PrivateButton } from "./cardElements";

// definindo o tipo de ícone para ser usado dinamicamente
type Icon = {
  titleicon: ReactNode;
  alt: string;
  src: string;
  className?: string;
};

type IconsCardProps = ImageProps & {
  alt: string;
  titleicon: ReactNode;
};

const IconsCard = ({ alt, titleicon, ...props }: IconsCardProps) => {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger>
          <Image {...props} width={25} height={25} alt={alt} loading="lazy" />
        </TooltipTrigger>
        <TooltipContent side="top">
          <span className="font-semibold">{titleicon}</span>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

type BigCardsProps = ImageProps & {
  title: string;
  description: string;
  demo?: string;
  repository?: string;
  priority?: boolean;
  layout?: "grid" | "list";
  icons: Icon[]; // passando a lista de ícones aqui
};

export function Card({
  title,
  description,
  demo,
  repository,
  priority,
  alt,
  layout = "grid",
  icons, // Recebe a lista de ícones
  ...props
}: BigCardsProps) {
  const isList = layout === "list";

  return (
    <div
      className={`flex flex-col rounded-xl border shadow-lg transition-transform duration-500 ${isList ? "hover:scale-[1.01]" : "hover:scale-[1.03]"}`}
    >
      <div
        className={`flex grow flex-col p-2 ${isList ? "md:flex-row md:items-center md:gap-3" : ""}`}
      >
        <div
          className={`aspect-video overflow-hidden rounded-lg ${isList ? "md:w-80 md:shrink-0" : ""}`}
        >
          <Image
            sizes={
              isList
                ? "(min-width: 768px) 320px, 100vw"
                : "(min-width: 1024px) 600px, 100vw"
            }
            {...props}
            priority={priority}
            alt={alt}
          />
        </div>
        <div className="flex grow flex-col self-stretch p-3">
          <h2 className="text-lg font-bold text-slate-800 dark:bg-gradient-text-dark dark:bg-clip-text dark:text-neutral-50 dark:text-transparent">
            {title}
          </h2>
          <p className="mb-3 text-sm text-neutral-500 dark:text-description">
            {description}
          </p>

          <div className="mt-auto flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
            <div className="flex items-center gap-2">
              {/* Renderiza os ícones dinamicamente */}
              {icons.map((icon, index) => (
                <IconsCard
                  key={index}
                  titleicon={icon.titleicon}
                  alt={icon.alt}
                  src={icon.src}
                  className={icon.className}
                />
              ))}
            </div>
            <div className="flex flex-col justify-center space-y-2 lg:flex-row lg:items-center lg:space-x-3 lg:space-y-0">
              {demo && <DemoButton href={demo} />}
              {repository ? (
                <RepositoryButton href={repository} />
              ) : (
                <PrivateButton />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
