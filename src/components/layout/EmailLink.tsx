"use client";

import { ArrowUpRight, Mail, X } from "lucide-react";
import { useId, useRef, useState } from "react";
import { siteConfig } from "@/lib/metadata";

const { email } = siteConfig;
const gmailCompose = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;

export function EmailLink({ showAddress = false }: { showAddress?: boolean }) {
  const id = useId();
  const options = useRef<HTMLDivElement>(null);
  const address = useRef<HTMLInputElement>(null);
  const [copyLabel, setCopyLabel] = useState("Copy address");

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyLabel("Copied");
    } catch {
      address.current?.select();
      setCopyLabel("Select and copy");
    }
  }

  return (
    <>
      <a
        className={showAddress ? "text-link" : "email-link"}
        href={`mailto:${email}`}
        aria-label={showAddress ? email : "Email me"}
        aria-controls={id}
        onClick={() => {
          // Keep native mailto navigation. Browsers don't report whether a mail app opened.
          setCopyLabel("Copy address");
          options.current?.showPopover?.();
        }}
      >
        {showAddress ? (
          <>{email} <ArrowUpRight size={16} aria-hidden /></>
        ) : (
          <><Mail size={18} strokeWidth={1.7} aria-hidden /><span>Email me</span></>
        )}
      </a>
      <div ref={options} id={id} popover="auto" className="email-options" aria-label="Email options" role="group">
        <div className="flex items-center">
          <input ref={address} readOnly value={email} aria-label="Email address" onFocus={event => event.target.select()} />
          <button type="button" popoverTarget={id} popoverTargetAction="hide" aria-label="Close email options">
            <X size={18} aria-hidden />
          </button>
        </div>
        <div className="flex flex-wrap justify-between gap-x-3">
          <button className="text-link" type="button" onClick={copyAddress} aria-live="polite">
            {copyLabel}
          </button>
          <a className="text-link" href={gmailCompose} target="_blank" rel="noreferrer">
            Use Gmail <ArrowUpRight size={15} aria-hidden />
          </a>
        </div>
      </div>
    </>
  );
}
