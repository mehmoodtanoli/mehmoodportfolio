import type { ReactNode } from "react";

interface SkillItemProps {
  icon: ReactNode;
  label: string;
}

const SkillItem = ({ icon, label }: SkillItemProps) => {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border/70 bg-background px-4 py-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-foreground">
        {icon}
      </span>
      <span className="text-sm font-medium text-foreground">{label}</span>
    </div>
  );
};

export default SkillItem;
export type { SkillItemProps };
