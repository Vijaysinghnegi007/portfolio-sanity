"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CredentialCard } from "./CredentialCard";
import type { Credential } from "./types";

interface CredentialsGridProps {
  credentials: Credential[];
}

export function CredentialsGrid({ credentials }: CredentialsGridProps) {
  const [selected, setSelected] = useState<Credential | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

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
        className="fixed inset-0 m-auto max-h-[90vh] w-[min(90vw,900px)] max-w-none overflow-auto rounded-2xl border  p-4 "
        aria-label="Credential preview"
      >
        {selected && (
          <div>
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">{selected.title}</h2>
                <p className="text-sm text-white/50">{selected.issuer}</p>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close credential preview"
                className="rounded-full border px-4 py-2 text-sm focus-visible:outline-2 focus-visible:outline-muted"
              >
                Close
              </button>
            </div>

            <div className="relative aspect-16/10 w-full overflow-hidden rounded-xl">
              <Image
                src={selected.image}
                alt={`${selected.title} full preview`}
                fill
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
