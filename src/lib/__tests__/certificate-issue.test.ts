import { describe, it, expect } from "vitest";
import { LESSON_CATALOG } from "@/lib/lesson-catalog";
import { CERTIFICATE, fitName } from "@/lib/certificate";
import {
  CERT_CODE_PATTERN,
  allLessonsComplete,
  displayName,
  formatIssued,
  isCertificateCode,
  linkedInAddUrl,
  linkedInPostUrl,
  canExportCertificate,
  printedName,
  newCertificateCode,
  verifyUrl,
} from "@/lib/certificate-issue";

const allDone = () => LESSON_CATALOG.map((l) => ({ lessonId: l.id, completed: true }));

describe("certificate layout", () => {
  it("keeps short names at the design size and shrinks longer ones to the rule", () => {
    expect(fitName(330)).toBe(CERTIFICATE.nameSize);
    expect(fitName(CERTIFICATE.nameMaxWidth * 2)).toBe(CERTIFICATE.nameSize / 2);
  });
});

describe("certificate codes", () => {
  it("makes codes that match the pattern", () => {
    for (let i = 0; i < 50; i++) expect(newCertificateCode()).toMatch(CERT_CODE_PATTERN);
  });

  it("is deterministic for a fixed random source", () => {
    const zeros = (n: number) => new Uint8Array(n);
    expect(newCertificateCode(zeros)).toBe(newCertificateCode(zeros));
    expect(newCertificateCode(zeros)).toMatch(CERT_CODE_PATTERN);
  });

  it("rejects malformed codes", () => {
    expect(isCertificateCode("abc")).toBe(false);
    expect(isCertificateCode("ABCDEFGHI0")).toBe(false); // 0 is not in the alphabet
    expect(isCertificateCode("ABCDEFGHJK2")).toBe(false); // 11 chars
    expect(isCertificateCode("abcdefghjk")).toBe(false); // lowercase
    expect(isCertificateCode("ABCDEFGH23")).toBe(true);
  });
});

describe("allLessonsComplete", () => {
  it("is true only when every catalog lesson is complete", () => {
    expect(allLessonsComplete(allDone())).toBe(true);
    for (const l of LESSON_CATALOG) {
      expect(allLessonsComplete(allDone().filter((p) => p.lessonId !== l.id)), l.id).toBe(false);
    }
    expect(allLessonsComplete(allDone().map((p, i) => (i === 0 ? { ...p, completed: false } : p)))).toBe(false);
    expect(allLessonsComplete([])).toBe(false);
  });
});

describe("display helpers", () => {
  it("builds the verification URL", () => {
    expect(verifyUrl("ABCDEFGH23")).toMatch(/^https?:\/\/.+\/verify\/ABCDEFGH23$/);
  });

  it("shows first name and last initial only", () => {
    expect(displayName("Jane Q Smith")).toBe("Jane S.");
    expect(displayName("  Jane   Smith ")).toBe("Jane S.");
    expect(displayName("Prince")).toBe("Prince");
    expect(displayName("   ")).toBe("Learner");
  });

  it("formats the issue date in UTC", () => {
    expect(formatIssued(new Date("2026-10-28T23:30:00Z"))).toBe("October 28, 2026");
    expect(formatIssued(new Date("2026-10-28T00:10:00Z"))).toBe("October 28, 2026");
  });
});

describe("LinkedIn links", () => {
  it("shares only the public verification URL in a post", () => {
    const u = new URL(linkedInPostUrl("ABCDEFGH23"));
    expect(u.origin + u.pathname).toBe("https://www.linkedin.com/sharing/share-offsite/");
    expect([...u.searchParams]).toEqual([["url", verifyUrl("ABCDEFGH23")]]);
  });

  it("supplies the credential fields for the profile form", () => {
    const u = new URL(linkedInAddUrl("ABCDEFGH23", new Date("2026-10-28T12:00:00Z")));
    expect(u.origin + u.pathname).toBe("https://www.linkedin.com/profile/add");
    expect(u.searchParams.get("startTask")).toBe("CERTIFICATION_NAME");
    expect(u.searchParams.get("name")).toBe("Answer Engine Optimization");
    expect(u.searchParams.get("organizationName")).toBe("Learn AEO");
    expect(u.searchParams.get("issueYear")).toBe("2026");
    expect(u.searchParams.get("issueMonth")).toBe("10");
    expect(u.searchParams.get("certId")).toBe("ABCDEFGH23");
    expect(u.searchParams.get("certUrl")).toMatch(/\/verify\/ABCDEFGH23$/);
  });
});

describe("what the certificate prints (it must match /verify)", () => {
  it("prints the issued record's name once it exists, never an unsaved typed name", () => {
    expect(printedName({ name: "Learner" }, "Jane Smith")).toBe("Learner");
    expect(printedName({ name: "Jane Smith" }, "Jane Smith")).toBe("Jane Smith");
  });

  it("previews the typed name before the record arrives", () => {
    expect(printedName(null, "Jane Smith")).toBe("Jane Smith");
  });

  it("allows download and share only with an issued record and no unsaved name", () => {
    expect(canExportCertificate({ cert: null, unsaved: false, imageReady: true })).toBe(false);
    expect(canExportCertificate({ cert: { name: "Jane" }, unsaved: true, imageReady: true })).toBe(false);
    expect(canExportCertificate({ cert: { name: "Jane" }, unsaved: false, imageReady: false })).toBe(false);
    expect(canExportCertificate({ cert: { name: "Jane" }, unsaved: false, imageReady: true })).toBe(true);
  });
});
