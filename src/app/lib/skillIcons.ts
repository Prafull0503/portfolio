import * as SiIcons from "react-icons/si";
import type { IconType } from "react-icons";
import { CodeIcon } from "@/app/components/Icons";

const siIcons = SiIcons as unknown as Record<string, IconType>;

export function getSkillIcon(icon: string): IconType {
  return siIcons[icon] ?? CodeIcon;
}
