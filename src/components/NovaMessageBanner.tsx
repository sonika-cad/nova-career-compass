import { Sparkles } from "lucide-react";

interface NovaMessageBannerProps {
  message: string;
  tag?: string;
}

export function NovaMessageBanner({ message, tag }: NovaMessageBannerProps) {
  return (
    <div className="glass-panel flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-start sm:gap-4 sm:p-5">
      <div className="flex shrink-0 items-center gap-3">
        <div className="nova-orb flex h-10 w-10 items-center justify-center rounded-full">
          <Sparkles className="h-4 w-4 text-primary-foreground" />
        </div>
        <div className="sm:hidden">
          <p className="font-display text-sm font-semibold text-foreground">Nova</p>
          <p className="text-xs text-cyan">AI Career Mentor</p>
        </div>
      </div>
      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="hidden items-center gap-2 sm:flex">
          <span className="font-display text-sm font-semibold text-foreground">Nova</span>
          <span className="rounded-full bg-primary/20 px-2 py-0.5 text-xs font-medium text-cyan">
            AI Career Mentor
          </span>
          {tag ? (
            <span className="text-xs text-muted-foreground">• {tag}</span>
          ) : null}
        </div>
        <p className="text-sm leading-relaxed text-foreground/95 sm:text-base">{message}</p>
      </div>
    </div>
  );
}