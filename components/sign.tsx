import {
  BanknotesIcon,
  BookOpenIcon,
  ChatBubbleLeftRightIcon,
  ClipboardDocumentCheckIcon,
  GlobeAltIcon,
  HeartIcon,
  HomeIcon,
  PencilSquareIcon,
  PhoneIcon,
  ShieldCheckIcon,
  UserGroupIcon,
} from "@heroicons/react/24/solid";
import type { CSSProperties } from "react";
import Link from "next/link";

const dark = "#14203c";
const light = "#ffffff";

/**
 * One front door for each topic. Neighbouring doors differ in how light they
 * are as well as in colour, because older eyes find blues, greens and purples
 * hard to tell apart. Text on every colour meets WCAG AAA (7:1).
 */
const doors: Record<
  string,
  { Icon: typeof HomeIcon; paint: string; text: string }
> = {
  checklist: {
    Icon: ClipboardDocumentCheckIcon,
    paint: "#ffd23f",
    text: dark,
  },
  money: { Icon: BanknotesIcon, paint: "#0f5135", text: light },
  legal: { Icon: PencilSquareIcon, paint: "#f7a072", text: dark },
  safety: { Icon: ShieldCheckIcon, paint: "#8a1a26", text: light },
  talk: { Icon: ChatBubbleLeftRightIcon, paint: "#8ecdf0", text: dark },
  carers: { Icon: HeartIcon, paint: "#f6b3c6", text: dark },
  groups: { Icon: UserGroupIcon, paint: "#56297a", text: light },
  home: { Icon: HomeIcon, paint: "#17439b", text: light },
  websites: { Icon: GlobeAltIcon, paint: "#b9d89a", text: dark },
  phone: { Icon: PhoneIcon, paint: "#14203c", text: light },
  about: { Icon: BookOpenIcon, paint: "#d9dee8", text: dark },
};

function getDoor(icon: string) {
  const door = doors[icon];
  if (!door) throw new Error(`No picture called "${icon}"`);
  return door;
}

function Door({ icon }: { icon: string }) {
  const { Icon, paint, text } = getDoor(icon);
  return (
    <svg aria-hidden="true" viewBox="0 0 80 122" className="door">
      {/* Frame, with an arched window above the door */}
      <path
        d="M2 122V40a38 38 0 0 1 76 0v82Z"
        fill="#fff"
        stroke={dark}
        strokeWidth="3"
      />
      <path
        d="M11 35a29 29 0 0 1 58 0ZM40 35V6M40 35 19.5 14.500M40 35 60.5 14.5"
        fill="#ffedb0"
        stroke={dark}
        strokeWidth="2.5"
      />
      {/* The door itself */}
      <path d="M11 122V41h58v81" fill={paint} stroke={dark} strokeWidth="2.5" />
      <Icon x="20" y="45" width="40" height="40" fill={text} />
      <path
        d="M19 94h17v20H19ZM44 94h17v20H44Z"
        fill="none"
        stroke={text}
        strokeWidth="2"
      />
      <circle cx="63" cy="88" r="2.8" fill={text} />
    </svg>
  );
}

/**
 * The front door is how people find their way: the door pressed on the home
 * page is the same door, with the same colour, picture and words, at the top
 * of the page it leads to. The idea comes from care homes that make each bedroom
 * door look like a different front door.
 */
export function SignLink(props: {
  href: string;
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <Link href={props.href} className="sign sign-link">
      <Door icon={props.icon} />
      <span className="sign-words">
        <span className="sign-title">{props.title}</span>
        <span className="block">{props.description}</span>
      </span>
    </Link>
  );
}

export function SignHeading({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description?: string;
}) {
  const { paint, text } = getDoor(icon);
  return (
    <div
      className="sign sign-heading"
      style={{ "--paint": paint, "--paint-text": text } as CSSProperties}
    >
      <Door icon={icon} />
      <div className="sign-words">
        <h1 className="sign-title">{title}</h1>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}
