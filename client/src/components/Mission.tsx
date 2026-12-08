import { missionItems } from "@/lib/missionItems";

export function Mission() {
  return (
    <section className="w-full section-style !max-w-5xl horizontal-padding-style vertical-margin-style">
      <div className="flex flex-col md:flex-row justify-center items-center gap-10">

        <div className="text-center md:text-right md:self-start md:flex-1">
          <span className="text-xl sm:text-2xl">{missionItems[0].label}</span>
          <p className="mt-3 md:mt-5 text-sm sm:text-base text-white/50">
            {missionItems[0].content}
          </p>
        </div>

        <div className="flex justify-center items-center md:self-stretch">
          <div
            aria-hidden="true"
            className="-skew-6 rounded-full
                       h-[0.15rem] w-32
                       md:h-2/3 md:w-[0.15rem]
                       bg-[linear-gradient(to_right,#3a3a3a00,#3a3a3a,#3a3a3a00)]
                       md:bg-[linear-gradient(to_bottom,#3a3a3a00,#3a3a3a,#3a3a3a00)]"
          />
        </div>


        <div className="text-center md:text-left md:mt-20 md:self-end md:flex-1">
          <span className="text-xl sm:text-2xl">{missionItems[1].label}</span>
          <p className="mt-3 md:mt-5 text-sm sm:text-base text-white/50">
            {missionItems[1].content}
          </p>
        </div>
      </div>
    </section>
  );
}