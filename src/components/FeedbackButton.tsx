"use client";

import { useRef, useState } from "react";

export default function FeedbackButton() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label="Give feedback"
        title="Give feedback"
        aria-haspopup="dialog"
        className="feedback-trigger btn-primary fixed z-40 size-12 no-print"
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        <svg aria-hidden="true" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
          <path d="M7 4h10a5 5 0 0 1 5 5v5a5 5 0 0 1-5 5h-6l-5 3v-3.1A5 5 0 0 1 2 14V9a5 5 0 0 1 5-5Z" />
          <path d="M8 11.5h.01M12 11.5h.01M16 11.5h.01" strokeLinecap="round" strokeWidth="2.5" />
        </svg>
      </button>
      <dialog
        ref={dialog}
        aria-label="Give feedback"
        className="feedback-dialog no-print m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-md rounded-2xl bg-white text-sand-100 shadow-xl backdrop:bg-slate-950/50"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="relative p-5 sm:p-7">
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Close feedback"
            className="absolute top-2 right-2 grid size-11 place-items-center rounded-full text-sand-400 hover:bg-obsidian-light"
          >
            <svg aria-hidden="true" className="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          {open && <FeedbackForm close={() => dialog.current?.close()} />}
        </div>
      </dialog>
    </>
  );
}

function FeedbackForm({ close }: { close: () => void }) {
  const [rating, setRating] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!message.trim() || state === "sending") return;

    setState("sending");
    setErrorMsg(null);

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: message.trim(),
          rating,
          page: window.location.pathname,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to send feedback");
      }

      setState("sent");
    } catch (err) {
      setState("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  if (state === "sent") {
    return (
      <div className="py-4 text-center" role="status">
        <h2 className="mb-2 text-xl font-bold">Thank you</h2>
        <p className="mb-6 text-sand-400">We received your feedback.</p>
        <button onClick={close} className="btn-primary">Close</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="pr-8 text-xl font-bold">Share feedback</h2>
      <p className="mt-2 mb-5 text-sm text-sand-400">Tell us what worked or what we could improve.</p>
      <fieldset className="mb-5">
        <legend className="mb-2 text-sm font-semibold">Rating (optional)</legend>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setRating(rating === n ? null : n)}
              className="min-h-11 flex-1 rounded-lg border border-gold-700/60 font-semibold hover:border-gold-500 aria-pressed:bg-gold-500 aria-pressed:text-white"
              aria-label={`Rate ${n} out of 5`}
              aria-pressed={rating === n}
            >
              {n}
            </button>
          ))}
        </div>
      </fieldset>
      <label htmlFor="feedback-message" className="mb-2 block text-sm font-semibold">Your feedback</label>
      <textarea
        id="feedback-message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
        rows={4}
        maxLength={2000}
        placeholder="What's on your mind?"
        className="mb-4 block w-full rounded-lg border border-gold-700/60 p-3 text-base focus:outline-gold-500"
      />
      {errorMsg && <p role="alert" className="mb-4 text-sm text-red-700">{errorMsg}</p>}
      <div className="flex gap-3">
        <button type="button" onClick={close} className="btn-secondary flex-1">Cancel</button>
        <button type="submit" disabled={state === "sending" || !message.trim()} className="btn-primary flex-1">
          {state === "sending" ? "Sending..." : "Send"}
        </button>
      </div>
    </form>
  );
}
