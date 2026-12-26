import { techIcons } from "@/lib/tech-icons";
import type { TechKey } from "@/lib/tech";

/**
 * Every technology logo is defined once in this hidden sprite and reused with <use> (see TechIcon),
 * which keeps the page small even though logos repeat across sections.
 */
export function TechSprite() {
  return (
    <svg width="0" height="0" aria-hidden focusable="false" style={{ position: "absolute", overflow: "hidden" }}>
      <defs>
        {(Object.keys(techIcons) as TechKey[]).map((id) => {
          const Icon = techIcons[id];
          return (
            <symbol key={id} id={`tech-${id}`} viewBox="0 0 24 24">
              <Icon size="100%" />
            </symbol>
          );
        })}
      </defs>
    </svg>
  );
}
