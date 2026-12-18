"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useAuthModal } from "@/components/AuthModal";
import Navbar from "@/components/Navbar";
import { LESSON_CATALOG } from "@/lib/lesson-catalog";
import { fetchJson } from "@/lib/fetch-json";
import { CERTIFICATE, fitName } from "@/lib/certificate";
import { canExportCertificate, formatIssued, linkedInAddUrl, linkedInPostUrl, printedName } from "@/lib/certificate-issue";

type IssuedCertificate = { code: string; name: string; issuedAt: string; url: string };

export default function CertificateContent() {
  const { data: session, status, update } = useSession();
  const { openAuthModal } = useAuthModal();
  const [allCompleted, setAllCompleted] = useState<boolean | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [image, setImage] = useState<{ url: string; name: string; record: IssuedCertificate | null } | null>(null);
  // The issued record (code, date, verification URL), from POST /api/certificate.
  const [cert, setCert] = useState<IssuedCertificate | null>(null);
  const [copyStatus, setCopyStatus] = useState("");

  // The name printed is the account name. Accounts made by email link have none, so the
  // learner can type it here (saved to the account); until they do, it reads "Learner".
  const accountName = session?.user?.name?.trim() ?? "";
  const [typedName, setTypedName] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const userName = (typedName ?? accountName).trim() || "Learner";
  const unsaved = typedName !== null && typedName.trim() !== "" && typedName.trim() !== accountName;
  const [saveError, setSaveError] = useState(false);
  // POST /api/certificate failed: Download and Share stay disabled, so say why and offer a retry.
  const [issueError, setIssueError] = useState(false);

  async function saveName() {
    if (!unsaved || typedName === null) return;
    setSaving(true);
    try {
      const name = typedName.trim().slice(0, 60);
      const res = await fetch("/api/account", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name }) });
      if (res.ok) {
        setSaveError(false);
        await update({ name });
        issue();
      } else {
        setSaveError(true);
      }
    } catch {
      setSaveError(true);
    } finally {
      setSaving(false);
    }
  }

  useEffect(() => {
    if (session?.user) {
      fetchJson<{ lessons: Record<string, { completed: boolean }> }>("/api/progress")
        .then((data) => {
          const lessonIds = LESSON_CATALOG.map((l) => l.id);
          const completed = lessonIds.every(
            (id) => data.lessons[id]?.completed
          );
          setAllCompleted(completed);
        })
        .catch(() => setAllCompleted(false));
    }
  }, [session]);

  // Issue (or fetch) the certificate record. The server checks every lesson is complete; the
  // name on the record follows the account, so this runs again after a name save.
  function issue() {
    setCert(null);
    setIssueError(false);
    fetchJson<IssuedCertificate>("/api/certificate", { method: "POST" })
      .then(setCert)
      .catch(() => {
        setCert(null);
        setIssueError(true);
      });
  }

  useEffect(() => {
    if (allCompleted) issue();
  }, [allCompleted]);

  // What the canvas draws: the issued record's name (so the PNG matches /verify), or the typed
  // name as a preview while it is unsaved (export is blocked until it is saved).
  const drawnName = printedName(unsaved ? null : cert, userName);
  const imageDataUrl = image?.url;
  const exportable = canExportCertificate({
    cert, unsaved: unsaved || saving, imageReady: image?.record === cert && image.name === drawnName,
  });

  useEffect(() => {
    if (allCompleted && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const img = new Image();
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        ctx.textAlign = "center";
        ctx.fillStyle = CERTIFICATE.nameColor;
        ctx.font = `${CERTIFICATE.nameSize}px ${CERTIFICATE.nameFont}`;
        ctx.font = `${fitName(ctx.measureText(drawnName).width)}px ${CERTIFICATE.nameFont}`;
        ctx.fillText(drawnName, CERTIFICATE.nameX, CERTIFICATE.nameY, CERTIFICATE.nameMaxWidth);

        // The issue date and verification URL, once the record exists.
        if (cert) {
          ctx.font = `${CERTIFICATE.metaSize}px ${CERTIFICATE.metaFont}`;
          ctx.fillStyle = CERTIFICATE.metaColor;
          ctx.fillText(formatIssued(new Date(cert.issuedAt)), CERTIFICATE.dateX, CERTIFICATE.metaY);
          ctx.fillText(cert.url.replace(/^https?:\/\//, ""), CERTIFICATE.urlX, CERTIFICATE.metaY, CERTIFICATE.metaMaxWidth);
        }

        setImage({ url: canvas.toDataURL("image/png"), name: drawnName, record: cert });
      };
      img.src = CERTIFICATE.src;
      return () => { img.onload = null; };
    }
  }, [allCompleted, drawnName, cert]);

  if (status === "loading" || (session && allCompleted === null)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <span className="text-5xl block mb-4 animate-pulse" aria-hidden="true">✦</span>
          <p className="font-body text-sand-500 text-sm">
            Preparing your certificate...
          </p>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen grain-overlay">
        <Navbar />
        <div className="max-w-3xl mx-auto px-6 pt-28 pb-20 text-center">
          <span className="text-5xl block mb-4" aria-hidden="true">✦</span>
          <h1 className="font-display text-3xl text-sand-100 mb-4">
            Sign in to view your certificate
          </h1>
          <button
            type="button"
            onClick={() => openAuthModal({ mode: "signin", next: "/certificate" })}
            className="btn-primary py-3 px-8 text-sm"
          >
            Sign In
          </button>
        </div>
      </div>
    );
  }

  if (!allCompleted) {
    return (
      <div className="min-h-screen grain-overlay">
        <Navbar />
        <div className="max-w-3xl mx-auto px-6 pt-28 pb-20 text-center">
          <span className="text-5xl block mb-4" aria-hidden="true">✦</span>
          <h1 className="font-display text-3xl font-light text-sand-100 mb-3">
            Certificate{" "}
            <span className="text-gradient-gold font-medium">Locked</span>
          </h1>
          <p className="font-body text-sm text-sand-400 mb-8">
            Complete all {LESSON_CATALOG.length} lessons to unlock your Learn AEO Certificate.
          </p>
          <Link href="/dashboard" className="btn-primary py-3 px-8 text-sm">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  function handleDownload() {
    if (!exportable || !imageDataUrl) return;
    const link = document.createElement("a");
    link.download = "learn-aeo-certificate.png";
    link.href = imageDataUrl;
    link.click();
  }

  async function copyLink(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      setCopyStatus("Link copied");
    } catch {
      setCopyStatus("Select the verification link above and copy it manually.");
    }
  }

  async function handleShare() {
    if (!exportable || !imageDataUrl || !cert) return;
    if (!navigator.share) return copyLink(cert.url);
    try {
      const blob = await (await fetch(imageDataUrl)).blob();
      const file = new File([blob], "learn-aeo-certificate.png", { type: "image/png" });
      const data = { title: "My Learn AEO Certificate", text: "I completed the Learn AEO course!", url: cert.url };
      const withImage = { ...data, files: [file] };
      await navigator.share(navigator.canShare?.(withImage) ? withImage : data);
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) await copyLink(cert.url);
    }
  }

  return (
    <div className="min-h-screen grain-overlay">
      <Navbar />
      <canvas ref={canvasRef} className="hidden" />

      <div className="max-w-4xl mx-auto px-6 lg:px-8 pt-28 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10"
        >
          <span className="text-4xl block mb-3" aria-hidden="true">✦</span>
          <h1 className="font-display text-4xl md:text-5xl font-light text-sand-100 mb-2">
            Congratulations,{" "}
            <span className="text-gradient-gold font-medium">
              {userName.split(" ")[0]}
            </span>
          </h1>
          <p className="font-body text-sand-400 font-light">
            You have completed all {LESSON_CATALOG.length} lessons. Here is your certificate.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="overflow-hidden rounded-sm bg-white shadow-xl">
            {imageDataUrl ? (
              <img
                src={imageDataUrl}
                alt={`Learn AEO certificate of completion in Answer Engine Optimization for ${drawnName}`}
                className="w-full h-auto"
              />
            ) : (
              <div className="aspect-[1.414/1] flex items-center justify-center">
                <span className="text-5xl animate-pulse" aria-hidden="true">✦</span>
              </div>
            )}
          </div>
        </motion.div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveName();
          }}
          className="mt-8 flex flex-col sm:flex-row sm:items-end justify-center gap-3"
        >
          <label className="flex-1 max-w-sm">
            <span className="block font-body text-xs tracking-[0.15em] uppercase text-sand-400 mb-1.5">Name on the certificate</span>
            <input
              value={typedName ?? accountName}
              onChange={(e) => setTypedName(e.target.value)}
              maxLength={60}
              autoComplete="name"
              placeholder="Your full name"
              className="w-full bg-obsidian-lighter border border-gold-700/30 focus:border-gold-500/60 outline-none px-4 py-2.5 font-body text-sm text-sand-100 placeholder:text-sand-600"
            />
          </label>
          <button type="submit" disabled={!unsaved || saving} className="btn-secondary py-2.5 px-6 text-sm disabled:opacity-50">
            {saving ? "Saving…" : "Save to my account"}
          </button>
        </form>
        {unsaved && (
          <p className="mt-3 text-center font-body text-xs text-sand-400">
            Save your name to download or share your certificate.
          </p>
        )}
        {saveError && (
          <p role="alert" className="mt-3 text-center font-body text-xs text-gold-400">
            Could not save the name. Please try again.
          </p>
        )}

        {issueError && (
          <p role="alert" className="mt-3 text-center font-body text-xs text-gold-400">
            We couldn&rsquo;t issue your certificate just now. Try again in a minute.{" "}
            <button type="button" onClick={issue} className="underline underline-offset-2 hover:text-gold-300">
              Retry
            </button>
          </p>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex justify-center gap-4 mt-6"
        >
          <button
            onClick={handleDownload}
            disabled={!exportable}
            className="btn-primary py-3 px-8 text-sm disabled:opacity-50"
          >
            Download
          </button>
          <button
            onClick={handleShare}
            disabled={!exportable}
            className="btn-secondary py-3 px-8 text-sm disabled:opacity-50"
          >
            Share
          </button>
        </motion.div>

        {cert && !unsaved && !saving && (
          <section className="mt-8 rounded-2xl border border-gold-500/30 bg-obsidian-light p-5 text-center font-body sm:p-8">
            <h2 className="font-display text-2xl font-bold text-sand-100">Share your certificate</h2>
            <p className="mt-2 mb-4 text-sm text-sand-300">
              Anyone with this verification link can see your first name, last initial and issue date.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href={cert.url} className="max-w-full select-all text-[0.8125rem] sm:text-sm text-cyan-400 underline underline-offset-4 [overflow-wrap:anywhere]">
                {cert.url}
              </a>
              <button
                type="button"
                onClick={() => copyLink(cert.url)}
                className="btn-secondary py-2 px-5 text-xs"
              >
                Copy link
              </button>
            </div>
            <p role="status" className="mt-2 text-sm text-cyan-400">{copyStatus}</p>
            <div className="mt-5 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a href={linkedInPostUrl(cert.code)} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#0a66c2] px-5 py-3 text-sm font-semibold text-white hover:bg-[#084e96]">
                <span aria-hidden="true" className="rounded-sm bg-white px-1 font-bold text-[#0a66c2]">in</span>
                Post on LinkedIn
              </a>
              <a href={linkedInAddUrl(cert.code, new Date(cert.issuedAt))} target="_blank" rel="noopener noreferrer"
                className="text-sm font-semibold text-sand-200 underline underline-offset-4 hover:text-cyan-400">
                Add to LinkedIn profile
              </a>
            </div>
            <p className="mt-5 text-sm text-sand-400">
              Answer Engine Optimization · Learn AEO · {formatIssued(new Date(cert.issuedAt))} · ID {cert.code}
            </p>
          </section>
        )}
      </div>
    </div>
  );
}
