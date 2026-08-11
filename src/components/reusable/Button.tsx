import React from "react";
type ButtonType = "bordered" | "borderedless";
interface LinkButtonProps {
  href: string;
  type?: ButtonType;
  download?: string;
  children: React.ReactNode;
}
const LinkButton: React.FC<LinkButtonProps> = ({
  href,
  type = "bordered",
  download,
  children,
}) => {
  return (
    <a
      href={href}
      download={download}
      target="_blank"
      rel="noopener noreferrer"
    >
      <button
        className={`outline-hidden ${
          type == "bordered" &&
          "border border-primary px-2 py-1 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
        } rounded-sm bg-transparent`}
      >
        {children}
      </button>
    </a>
  );
};
export default LinkButton;
