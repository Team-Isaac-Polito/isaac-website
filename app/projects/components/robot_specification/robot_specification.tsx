import { ScrollReveal } from "@/app/components/shared/ScrollReveal/scroll_reveal";
import { CmsProjectSpecSection } from "@/app/lib/directus-types";

export function RobotSpecification({specifications}: {specifications: CmsProjectSpecSection[]}) {
    return (
        <>
            {specifications.map((system, index) => (
                <ScrollReveal
                    key={system.category}
                    direction="up"
                    delayMs={index * 100}
                >
                    <section className="project-spec-card h-full border border-[#1b1b3a]/12 bg-white/80 p-5 sm:p-7">
                        <div className="mb-5 flex items-start justify-between gap-4 border-b border-[#1b1b3a]/10 pb-5">
                            <div>
                                <h3 className="text-2xl font-extrabold sm:text-3xl">
                                    {system.category}
                                </h3>
                                {system.title && (
                                    <p className="mt-1 text-sm text-[#676778]">
                                        {system.title}
                                    </p>
                                )}
                            </div>
                            <span className="font-mono text-sm text-[#478d8d]">
                                {String(index + 1).padStart(2, "0")}
                            </span>
                        </div>
                        <dl className="divide-y divide-[#1b1b3a]/10">
                            {system.items.map((item) => (
                                <div
                                    key={item.label}
                                    className="project-spec-item grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-3 py-3 text-sm sm:gap-4 sm:text-base"
                                >
                                    <dt className="text-[#676778]">{item.label}</dt>
                                    <dd className="font-semibold text-[#1b1b3a]">
                                        {item.value}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </section>
                </ScrollReveal>
            ))}
        </>
    )
}