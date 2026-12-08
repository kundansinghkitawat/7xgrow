import type { ComponentType } from "react";
import {
  InstagramIcon,
  GithubIcon,
  TwitterIcon,
  FacebookIcon,
  type Props as IconProps,
} from "@/components/Icons";

export type BrainSocial = {
  label: string;
  href: string;
  Icon: ComponentType<IconProps>;
};

export type BrainItem = {
  name: string;
  role: string;
  image: string;
  socials: BrainSocial[];
};

export const brainItems: BrainItem[] = [
  {
    name: "Sarah Jenkins",
    role: "CEO & Founder",
    image: "/brain.png",

    socials: [
      {
        label: "Facebook",
        href: "https://facebook.com/sarah.jenkins",
        Icon: FacebookIcon,
      },
      {
        label: "Instagram",
        href: "https://instagram.com/sarah.jenkins",
        Icon: InstagramIcon,
      },
      { label: "X", href: "https://x.com/sarahjenkins", Icon: TwitterIcon },
    ],
  },
  {
    name: "David Chen",
    role: "Head of Technology",
    image: "/brain.png",

    socials: [
      {
        label: "GitHub",
        href: "https://github.com/davidchen",
        Icon: GithubIcon,
      },
      {
        label: "Instagram",
        href: "https://instagram.com/david.chen",
        Icon: InstagramIcon,
      },
      { label: "X", href: "https://x.com/davidchen", Icon: TwitterIcon },
    ],
  },
  {
    name: "Emily White",
    role: "Creative Director",
    image: "/brain.png",

    socials: [
      {
        label: "Facebook",
        href: "https://facebook.com/emily.white",
        Icon: FacebookIcon,
      },
      {
        label: "Instagram",
        href: "https://instagram.com/emily.white",
        Icon: InstagramIcon,
      },
      { label: "X", href: "https://x.com/emilywhite", Icon: TwitterIcon },
    ],
  },
  {
    name: "Marcus Rodriguez",
    role: "SEO Lead",
    image: "/brain.png",

    socials: [
      {
        label: "Facebook",
        href: "https://facebook.com/marcus.rodriguez",
        Icon: FacebookIcon,
      },
      {
        label: "GitHub",
        href: "https://github.com/marcusrodriguez",
        Icon: GithubIcon,
      },
      { label: "X", href: "https://x.com/marcusrodriguez", Icon: TwitterIcon },
    ],
  },
];
