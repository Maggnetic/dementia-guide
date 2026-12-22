import {
  BanknotesIcon,
  BookOpenIcon,
  ClipboardDocumentCheckIcon,
  GlobeAltIcon,
  HeartIcon,
  HomeIcon,
  PencilSquareIcon,
  PhoneIcon,
  ShieldCheckIcon,
  UserGroupIcon,
} from "@heroicons/react/24/solid";
import Link from "next/link";

const icons: Record<string, typeof HomeIcon> = {
  checklist: ClipboardDocumentCheckIcon,
  money: BanknotesIcon,
  legal: PencilSquareIcon,
  safety: ShieldCheckIcon,
  phone: PhoneIcon,
  carers: HeartIcon,
  groups: UserGroupIcon,
  home: HomeIcon,
  websites: GlobeAltIcon,
  about: BookOpenIcon,
};

function Picture({ icon }: { icon: string }) {
  const Icon = icons[icon];
  if (!Icon) throw new Error(`No picture called "${icon}"`);
  return <Icon aria-hidden="true" className="sign-picture" />;
}

/**
 * The yellow sign is how people find their way: the sign pressed on the home
 * page is the same sign, with the same picture and words, at the top of the
 * page it leads to. Dark on yellow is the usual choice for dementia-friendly
 * door signs.
 */
export function SignLink(props: {
  href: string;
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <Link href={props.href} className="sign sign-link">
      <Picture icon={props.icon} />
      <span className="min-w-0">
        <span className="sign-title">{props.title}</span>
        <span className="block">{props.description}</span>
      </span>
    </Link>
  );
}

export function SignHeading({ icon, title }: { icon: string; title: string }) {
  return (
    <div className="sign">
      <Picture icon={icon} />
      <h1 className="sign-title">{title}</h1>
    </div>
  );
}
