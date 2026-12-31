"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useScrollLock } from "@/components/providers/SmoothScrollProvider";
import { CredentialCard } from "./CredentialCard";
import type { Credential } from "./types";

interface CredentialsGridProps {
  credentials: Credential[];
}

export function CredentialsGrid({ credentials }: CredentialsGridProps) {
  const [selected, setSelected] = useState<Credential | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Keep the page perfectly still underneath the preview dialog.
  useScrollLock(selected !== null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (selected && !dialog.open) {
      dialog.showModal();
    } else if (!selected && dialog.open) {
      dialog.close();
    }
  }, [selected]);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:auto-rows-[minmax(190px,auto)]">
        {credentials.map((credential, index) => (
          <CredentialCard
            key={credential.id}
            credential={credential}
            index={index}
            onPreview={setSelected}
          />
        ))}
      </div>

      {/* Native accessible preview dialog */}
      <dialog
        ref={dialogRef}
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setSelected(null);
          }
        }}
        data-lenis-prevent
        className="fixed inset-0 m-auto max-h-[90vh] w-[min(90vw,900px)] max-w-none overflow-auto rounded-2xl border  p-4 "
        aria-label="Credential preview"
      >
        {selected && (
          <div>
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold">{selected.title}</h3>
                <p className="text-sm text-muted-foreground">{selected.issuer}</p>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close credential preview"
                className="rounded-full border border-brand/50 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-strong transition-colors hover:bg-brand-strong hover:text-brand-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              >
                Close
              </button>
            </div>

            <div className="relative aspect-16/10 w-full overflow-hidden rounded-xl">
              <Image
                src={selected.image}
                alt={`${selected.title} full preview`}
                fill
                unoptimized
                sizes="90vw"
                className="object-contain"
              />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
