import { coreItems } from "@/lib/coreItems";

export function Core() {
  return (
    <section className="w-full section-style horizontal-padding-style vertical-margin-style">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {coreItems &&
          coreItems.map((elem, id) => {
            return (
              <div
                key={id}
                className="flex flex-col justify-start items-center gap-2.5 text-center relative p-5"
              >
                <span className="w-3 h-3 border-t-2 border-l-2 border-white/30 absolute top-0 left-0" />
                <span className="w-3 h-3 border-b-2 border-r-2 border-white/30 absolute bottom-0 right-0" />
                <span className="text-base underline underline-offset-[0.35rem] decoration-brand-pink decoration-[0.1rem]">{elem.label}</span>
                <p className="text-white/50 leading-snug">{elem.content}</p>
              </div>
            );
          })}
      </div>
    </section>
  );
}
