'use client';

import React, { useEffect, useState } from 'react';
import { Award, ExternalLink, Calendar, CheckCircle2, PlusCircle, ShieldCheck, X } from 'lucide-react';
import { Certification } from '@/types';

const normalizeCertificateMediaUrl = (url: string) => {
  const githubBlob = url.match(/^https?:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/([^/]+\/.+)$/i);
  if (githubBlob) {
    const [, owner, repo, path] = githubBlob;
    return `https://raw.githubusercontent.com/${owner}/${repo}/${path}`;
  }
  return url;
};

const isPdfUrl = (url: string) => /\.pdf(?:[?#].*)?$/i.test(url);

interface CertificationsSectionProps {
  certifications: Certification[];
  onOpenAddModal?: () => void;
}

export const CertificationsSection: React.FC<CertificationsSectionProps> = ({
  certifications,
  onOpenAddModal,
}) => {
  const [selectedCertificate, setSelectedCertificate] = useState<Certification | null>(null);

  useEffect(() => {
    if (!selectedCertificate) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedCertificate(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCertificate]);

  return (
    <section className="py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono text-[#f0b232]">
            <Award className="w-3.5 h-3.5" />
            <span>CREDENTIALS AND KNOWLEDGE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Certifications & Validations</h2>
          <p className="text-sm text-gray-400 font-sans max-w-xl">
            Structured courseworks and technical assessments completed by Abhay.
          </p>
        </div>

        {onOpenAddModal && (
          <button
            onClick={onOpenAddModal}
            className="self-start sm:self-auto px-3.5 py-2 rounded-lg bg-[#25272e] hover:bg-[#2e313b] text-gray-200 hover:text-white border border-[#383a42] text-xs font-mono flex items-center gap-2 transition-colors"
          >
            <PlusCircle className="w-4 h-4 text-[#23a55a]" />
            <span>+ Add Certificate</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {certifications.map((cert) => {
          const mediaUrls = [cert.thumbnailImage, cert.badgeImage, cert.credentialUrl]
            .filter((url): url is string => Boolean(url));
          const pdfUrl = mediaUrls.find(isPdfUrl);
          const imageUrl = mediaUrls.find((url) => !isPdfUrl(url));

          return (
            <div
              key={cert.id}
              className="p-5 rounded-xl bg-[#18191d] border border-[#2e3038] hover:border-[#f0b232]/50 shadow-lg transition-all duration-200 flex flex-col justify-between space-y-4 group hover:-translate-y-1"
            >
              <div className="space-y-2.5">
                {(imageUrl || pdfUrl) && (
                  <div className="overflow-hidden rounded-lg border border-[#30333d] bg-[#111216]">
                    {imageUrl ? (
                      <button
                        type="button"
                        onClick={() => setSelectedCertificate(cert)}
                        className="block w-full"
                        aria-label={`View full ${cert.title} certificate`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={normalizeCertificateMediaUrl(imageUrl)}
                          alt={`${cert.title} certificate thumbnail`}
                          className="h-44 w-full object-contain"
                          loading="lazy"
                        />
                      </button>
                    ) : pdfUrl ? (
                      <iframe
                        src={`${normalizeCertificateMediaUrl(pdfUrl)}#toolbar=0&navpanes=0`}
                        className="h-44 w-full"
                        aria-label={`${cert.title} certificate preview`}
                        title={`${cert.title} certificate`}
                      />
                    ) : null}
                  </div>
                )}
                <div className="flex items-start justify-between gap-2">
                  <div className="p-2 rounded-lg bg-[#f0b232]/10 text-[#f0b232] border border-[#f0b232]/20">
                    <Award className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-gray-400">
                    <Calendar className="w-3 h-3" />
                    <span>{cert.date}</span>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-white group-hover:text-[#f0b232] transition-colors font-sans leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-mono text-[#38bdf8] mt-0.5">{cert.issuer}</p>
                </div>

                <p className="text-xs text-gray-300 leading-relaxed font-sans line-clamp-3">
                  {cert.description}
                </p>
              </div>

              <div className="space-y-3 pt-2 border-t border-[#262830]">
                <div className="flex flex-wrap gap-1">
                  {cert.skills.map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 rounded bg-[#23252d] text-[10px] font-mono text-gray-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {(imageUrl || pdfUrl) && (
                  <button
                    type="button"
                    onClick={() => setSelectedCertificate(cert)}
                    className="text-xs font-mono text-gray-400 hover:text-white"
                  >
                    View full certificate
                  </button>
                )}

                {pdfUrl && (
                  <a
                    href={normalizeCertificateMediaUrl(pdfUrl)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono text-[#38bdf8] hover:underline"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Certificate PDF ↗</span>
                  </a>
                )}

                {cert.credentialUrl && cert.credentialUrl !== pdfUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono text-[#38bdf8] hover:underline"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#23a55a]" />
                    <span>Verify Credential ↗</span>
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {selectedCertificate && (() => {
        const mediaUrls = [
          selectedCertificate.thumbnailImage,
          selectedCertificate.badgeImage,
          selectedCertificate.credentialUrl,
        ].filter((url): url is string => Boolean(url));
        const pdfUrl = mediaUrls.find(isPdfUrl);
        const imageUrl = mediaUrls.find((url) => !isPdfUrl(url));

        return (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCertificate.title} full certificate`}
            onClick={() => setSelectedCertificate(null)}
          >
            <div
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-[#383a42] bg-[#18191d] p-3"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <h3 className="truncate text-sm font-semibold text-white">{selectedCertificate.title}</h3>
                <button
                  type="button"
                  onClick={() => setSelectedCertificate(null)}
                  aria-label="Close certificate preview"
                  className="rounded p-1 text-gray-300 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {pdfUrl ? (
                <iframe
                  src={`${normalizeCertificateMediaUrl(pdfUrl)}#toolbar=1&navpanes=0`}
                  className="h-[80vh] w-full rounded bg-white"
                  title={`${selectedCertificate.title} PDF`}
                />
              ) : imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={normalizeCertificateMediaUrl(imageUrl)}
                  alt={`${selectedCertificate.title} certificate`}
                  className="max-h-[80vh] w-full object-contain"
                />
              ) : null}
            </div>
          </div>
        );
      })()}
    </section>
  );
};
