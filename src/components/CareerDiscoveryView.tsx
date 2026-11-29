import { useState } from "react";
import { ArrowRight, CheckCircle2, Columns3, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { CareerTrack } from "@/data/careers";
import { NovaMessageBanner } from "@/components/NovaMessageBanner";

interface CareerDiscoveryViewProps {
  novaMessage: string;
  interestNote: string;
  tracks: CareerTrack[];
  onSelectTrack: (track: CareerTrack) => void;
}

export function CareerDiscoveryView({
  novaMessage,
  interestNote,
  tracks,
  onSelectTrack,
}: CareerDiscoveryViewProps) {
  const [showCompare, setShowCompare] = useState(true);

  return (
    <section className="space-y-8" aria-label="Career Discovery Recommendations">
      <NovaMessageBanner message={novaMessage} tag={interestNote} />

      <div className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              3 Tailored Career Paths for You
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{interestNote}</p>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={() => setShowCompare((prev) => !prev)}
            className="w-fit border-cyan/30 bg-secondary/60 text-foreground hover:border-cyan/60 hover:bg-secondary"
          >
            <Columns3 className="mr-2 h-4 w-4 text-cyan" />
            {showCompare ? "Hide Compare Careers" : "Compare Careers"}
          </Button>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {tracks.map((track) => (
            <article
              key={track.id}
              className="glass-card-interactive flex flex-col justify-between rounded-2xl p-6"
            >
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/20 px-3 py-1 text-xs font-medium text-cyan">
                  <Sparkles className="h-3.5 w-3.5" />
                  {track.matchTag}
                </span>
                <div>
                  <h3 className="text-xl font-bold text-foreground">{track.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {track.tagline}
                  </p>
                </div>
                <dl className="grid grid-cols-2 gap-3 rounded-xl bg-background/50 p-3 text-xs">
                  <div>
                    <dt className="text-muted-foreground">Entry Salary</dt>
                    <dd className="mt-0.5 font-semibold text-foreground">{track.avgEntrySalary}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Job-Ready In</dt>
                    <dd className="mt-0.5 font-semibold text-cyan">{track.timeToJobReady}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Coding Level</dt>
                    <dd className="mt-0.5 font-semibold text-foreground">{track.codingLevel}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Creativity</dt>
                    <dd className="mt-0.5 font-semibold text-foreground">{track.creativityLevel}</dd>
                  </div>
                </dl>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  <strong className="text-foreground">Best for:</strong> {track.bestFor}
                </p>
              </div>

              <Button
                type="button"
                onClick={() => onSelectTrack(track)}
                className="nova-glow-btn mt-6 w-full cursor-pointer border-0 font-semibold"
              >
                Open A-to-Z Blueprint
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </article>
          ))}
        </div>
      </div>

      {showCompare ? (
        <div className="glass-panel overflow-hidden rounded-2xl p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-bold text-foreground sm:text-xl">Compare Careers</h3>
              <p className="text-xs text-muted-foreground sm:text-sm">
                Side-by-side breakdown so you can pick the path that fits your energy.
              </p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="w-36 text-muted-foreground">Criteria</TableHead>
                  {tracks.map((track) => (
                    <TableHead key={track.id} className="min-w-44 font-display text-sm font-semibold text-foreground">
                      {track.title}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow className="border-border/70">
                  <TableCell className="font-medium text-muted-foreground">Entry Salary</TableCell>
                  {tracks.map((t) => (
                    <TableCell key={t.id} className="font-semibold text-foreground">{t.avgEntrySalary}</TableCell>
                  ))}
                </TableRow>
                <TableRow className="border-border/70">
                  <TableCell className="font-medium text-muted-foreground">Time to Ready</TableCell>
                  {tracks.map((t) => (
                    <TableCell key={t.id} className="font-medium text-cyan">{t.timeToJobReady}</TableCell>
                  ))}
                </TableRow>
                <TableRow className="border-border/70">
                  <TableCell className="font-medium text-muted-foreground">Coding Required</TableCell>
                  {tracks.map((t) => (
                    <TableCell key={t.id} className="text-foreground">{t.codingLevel}</TableCell>
                  ))}
                </TableRow>
                <TableRow className="border-border/70">
                  <TableCell className="font-medium text-muted-foreground">Creativity</TableCell>
                  {tracks.map((t) => (
                    <TableCell key={t.id} className="text-foreground">{t.creativityLevel}</TableCell>
                  ))}
                </TableRow>
                <TableRow className="border-border/70">
                  <TableCell className="font-medium text-muted-foreground">Best Fit</TableCell>
                  {tracks.map((t) => (
                    <TableCell key={t.id} className="text-xs leading-relaxed text-muted-foreground">
                      {t.bestFor}
                    </TableCell>
                  ))}
                </TableRow>
                <TableRow className="border-0 hover:bg-transparent">
                  <TableCell className="font-medium text-muted-foreground">Action</TableCell>
                  {tracks.map((t) => (
                    <TableCell key={t.id}>
                      <Button
                        type="button"
                        size="sm"
                        variant="secondary"
                        onClick={() => onSelectTrack(t)}
                        className="cursor-pointer border border-primary/40 bg-primary/20 text-foreground hover:bg-primary/35"
                      >
                        <CheckCircle2 className="mr-1.5 h-3.5 w-3.5 text-cyan" />
                        Explore {t.title}
                      </Button>
                    </TableCell>
                  ))}
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>
      ) : null}
    </section>
  );
}