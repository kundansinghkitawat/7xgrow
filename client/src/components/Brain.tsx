import Image from "next/image";
import { brainItems, type BrainItem } from "@/lib/brainItems";
import { SectionHeadlineSupport } from "./SectionHeadlineSupport";

type Props = {
  member: BrainItem;
};

function BrainCard({ member }: Props) {
  return (
    <div className="aspect-[3/4] max-h-[28rem] w-full rounded-4xl rounded-br-3xl bg-[linear-gradient(to_bottom_right,#27272700,#272727_50%,#27272700)] p-[0.125rem]">
      <div
        className="relative isolate h-full w-full overflow-hidden rounded-[1.875rem] rounded-br-[1.375rem]
                   [clip-path:inset(0_round_1.875rem_1.875rem_1.375rem_1.875rem)]"
      >
        <Image
          src={member.image}
          alt={member.name}
          fill
          unoptimized
          className="object-cover object-top [clip-path:inset(0_round_1.875rem_1.875rem_1.375rem_1.875rem)]"
        />

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[30%] backdrop-blur-[2rem]
                     bg-gradient-to-t from-black/70 to-transparent
                     [mask-image:linear-gradient(to_bottom,transparent,black_55%)]
                     [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_55%)]"
        />

        <div className="absolute bottom-[1rem] left-[1rem] right-[3rem] text-white">
          <h3 className="text-[1.125rem] font-medium leading-tight">
            {member.name}
          </h3>
          <p className="text-[0.75rem] text-white/70">{member.role}</p>
        </div>

        <div className="absolute bottom-[0.5rem] right-[0.5rem] flex flex-col items-center gap-[1rem] rounded-xl bg-black p-1.5 py-[0.5rem]">
          {member.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="flex text-white/50 transition-colors duration-300 hover:text-white [&>svg]:h-[1.25rem] [&>svg]:w-[1.25rem]"
            >
              <social.Icon />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Brain() {
  return (
    <section className="w-full section-style horizontal-padding-style vertical-margin-style">
      <SectionHeadlineSupport
              heading="Brains Behind Our Excellence"
              subHeading="A leader with a vision and a team with the skills to match. Meet the minds who plan, build, and grow your brand every single day."
            />
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {brainItems.map((member) => (
          <BrainCard key={member.name} member={member} />
        ))}
      </div>
    </section>
  );
}