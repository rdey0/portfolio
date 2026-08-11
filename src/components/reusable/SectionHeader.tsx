import React from "react";
import OpenIcon from "../icons/OpenIcon";
interface SectionHeaderProps {
  title: string;
  description?: string;
  href?: string;
}
const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  description,
  href,
}) => {
  return (
    <div className="flex flex-col gap-1 mb-8">
      <div className="font-newsreader text-title italic">{title}</div>
      <p className="text-muted-foreground relative">
        {description}
        {href && (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground py-[1px] hover:text-foreground/90 transition-all duration-300 inline-flex relative -bottom-[2px] px-1"
          >
            <OpenIcon />
          </a>
        )}
      </p>
    </div>
  );
};
export default SectionHeader;
