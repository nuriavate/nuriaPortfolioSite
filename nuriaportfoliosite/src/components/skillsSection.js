import { CodeBracketIcon } from "@heroicons/react/20/solid";
import { ComputerDesktopIcon, PaintBrushIcon } from "@heroicons/react/24/outline";

export default function SkillsSection() {
  return (
    <section className="section-space-sm w-full bg-white">
      <div className="page-shell">
        <h1 className="font-urbanist text-4xl font-semibold text-[#270400] sm:text-4xl">
          Skills
        </h1>

        <div className="mt-10 grid gap-x-10 gap-y-10 lg:grid-cols-3">
          <SkillCard
            icon={<ComputerDesktopIcon className="h-8 w-8 text-[#270400]" aria-hidden="true" />}
            title="Software"
          >
            <SkillText>
              Figma, FigJam, Photoshop, Illustrator, After Effects, Premiere,
              DaVinci Resolve, Maya, Unity, Notion, GitHub, Claude
            </SkillText>
          </SkillCard>

          <SkillCard
            icon={<CodeBracketIcon className="h-8 w-8 text-[#270400]" aria-hidden="true" />}
            title="Front-end"
          >
            <SkillText>
              HTML, CSS, JavaScript, React, React Native, Flutter, Dart, SQL,
              PHP
            </SkillText>
          </SkillCard>

          <SkillCard
            icon={<PaintBrushIcon className="h-8 w-8 text-[#270400]" aria-hidden="true" />}
            title="Design"
          >
            <SkillText>
              UX Research, User Flows, Wireframing, Prototyping, Responsive
              Design, Design Systems, Interaction Design, Information
              Architecture, Accessibility, Usability Testing
            </SkillText>
          </SkillCard>
        </div>
      </div>
    </section>
  );
}

function SkillCard({ icon, title, children }) {
  return (
    <section className="p-1 sm:p-2">
      <div className="h-8 w-8">{icon}</div>
      <h3 className="font-urbanist mt-6 text-2xl font-semibold text-[#270400]">
        {title}
      </h3>
      <div className="mt-7 space-y-6">{children}</div>
    </section>
  );
}

function SkillText({ children }) {
  return (
    <p className="font-manrope text-base leading-7 text-[#270400]/78">
      {children}
    </p>
  );
}
