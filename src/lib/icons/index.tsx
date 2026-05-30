import React from "react";
import { z } from "zod";


import ArrowRight from "/public/arrow-right.svg";

const iconEnums = z.enum([
  "arrow-right",
]);

export type iconTypes = z.infer<typeof iconEnums>;

interface IconInterface extends React.SVGProps<SVGSVGElement> {
  name: iconTypes;
  svgProp?: React.SVGProps<SVGElement>;
  className?: string;
}

const icons: Record<iconTypes, React.JSX.Element> = {
  "arrow-right": <ArrowRight />,
};

const Icon = ({ name, svgProp, className, ...props }: IconInterface) => {
  return React.cloneElement(icons[name], { className, ...props, ...svgProp });
};

export default Icon;
