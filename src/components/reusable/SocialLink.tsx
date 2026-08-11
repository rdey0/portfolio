import React from "react";
import LinkButton from "./Button";
interface SocialLinkProps {
  href: string;
  children: React.ReactNode;
}
const SocialLink: React.FC<SocialLinkProps> = ({ href, children }) => {
  return (
    <LinkButton href={href} type="borderedless">
      <div className="hover:text-foreground/90 transition-all duration-300 p-1 flex items-center justify-center">
        {children}
      </div>
    </LinkButton>
  );
};
export default SocialLink;
