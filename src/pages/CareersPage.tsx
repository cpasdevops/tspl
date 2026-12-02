import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, CheckCircle2, MapPin, Send } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { useAuth } from '../context/AuthContext';
import { submitJobApplication } from '../services/cmsService';
import type { JobOpening } from '../types/cms';
import { SeoHead } from '../components/common/SeoHead';
import { FileUploadField } from '../components/common/FileUploadField';

export const CareersPage: React.FC = () => {
  const { jobs } = useSiteData();
  const { user, profile } = useAuth();
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(jobs[0] || null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    fullName: profile?.displayName || user?.displayName || '',
    email: user?.email || '',
    phone: profile?.phone || '',
    experienceYears: '',
    coverLetter: '',
    resumeUrl: '',
    resumeFileName: '',
  });

  const activeJob = selectedJob || jobs[0] || null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeJob) return;
    if (!form.resumeUrl.trim()) {
      setError('Please upload your resume PDF/Word file or provide a valid resume link.');
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      await submitJobApplication({
        jobId: activeJob.id,
        jobTitle: activeJob.title,
        userId: user?.uid || '',
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        experienceYears: form.experienceYears,
        coverLetter: form.coverLetter,
        resumeUrl: form.resumeUrl,
        resumeFileName: form.resumeFileName || 'Resume',
      });
      setSubmitted(true);
      setForm((prev) => ({
        ...prev,
        experienceYears: '',
        coverLetter: '',
        resumeUrl: '',
        resumeFileName: '',
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit application.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <SeoHead
        title="Careers & Open Positions | TSPL"
        description="Build your engineering and manufacturing career at TSPL. Explore CNC programming, cleanroom project management, QA metrology, and export sales openings."
      />

      <section className="bg-[#0B2A4A] text-white py-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="text-xs text-slate-300 mb-3">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#F28C28]">Careers</span>
          </div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight mb-3">
            Build Your Engineering Career at TSPL
          </h1>
          <p className="text-slate-300 max-w-2xl">
            Join 420+ machinists, CAD/CAM designers, cleanroom project managers, and quality
            specialists working on automated precision fabrication lines.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F7F9FC]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Open Positions List */}
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-2xl font-bold text-[#0B2A4A]">
              Current Openings ({jobs.length})
            </h2>
            {jobs.map((job) => {
              const isSelected = activeJob?.id === job.id;
              return (
                <article
                  key={job.id}
                  className={`bg-white border rounded-lg p-6 transition-colors ${
                    isSelected ? 'border-[#0B2A4A] ring-1 ring-[#0B2A4A]' : 'border-slate-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                    <span>
                      <strong className="text-[#F28C28]">{job.department}</strong>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span>{job.employmentType}</span>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span>{job.experience}</span>
                    </span>
                    {job.postedDate && <span className="tabular-nums">Posted {job.postedDate}</span>}
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#0B2A4A] mb-2">{job.title}</h3>
                  <div className="flex items-center gap-1.5 text-xs text-slate-600 mb-3">
                    <MapPin className="w-3.5 h-3.5 text-[#F28C28]" />
                    <span>{job.location}</span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{job.summary}</p>

                  {job.requirements && job.requirements.length > 0 && (
                    <ul className="space-y-1.5 mb-5 text-xs text-slate-600 list-disc pl-5">
                      {job.requirements.map((req) => (
                        <li key={req}>{req}</li>
                      ))}
                    </ul>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedJob(job);
                      setSubmitted(false);
                    }}
                    className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#0B2A4A] text-white'
                        : 'bg-slate-100 text-[#0B2A4A] hover:bg-slate-200'
                    }`}
                  >
                    <Briefcase className="w-3.5 h-3.5" />
                    {isSelected ? 'Selected for Application' : 'Apply for this Role'}
                  </button>
                </article>
              );
            })}
          </div>

          {/* Application Form with Resume Upload */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-7 sticky top-28">
              <h2 className="font-display text-xl font-bold text-[#0B2A4A] mb-1">
                Submit Your Application
              </h2>
              <p className="text-xs text-slate-500 mb-6">
                Applying for:{' '}
                <strong className="text-[#0B2A4A]">
                  {activeJob ? activeJob.title : 'General Engineering Role'}
                </strong>
              </p>

              {submitted ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                  <h3 className="font-display text-lg font-bold text-[#0B2A4A] mb-2">
                    Application Received
                  </h3>
                  <p className="text-sm text-slate-600 mb-6">
                    Thank you for applying to TSPL. Our HR &amp; Technical Recruitment team will
                    review your resume and contact shortlisted candidates.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2 text-xs font-semibold bg-[#0B2A4A] text-white rounded-md cursor-pointer"
                  >
                    Apply for Another Position
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-md">
                      {error}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B2A4A]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B2A4A]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B2A4A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Relevant Experience (Years)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., 5 years in CNC Sheet Metal"
                      value={form.experienceYears}
                      onChange={(e) => setForm({ ...form, experienceYears: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B2A4A]"
                    />
                  </div>

                  <FileUploadField
                    label="Resume (PDF / DOC / DOCX)"
                    kind="resume"
                    required
                    value={form.resumeUrl}
                    placeholder="Upload resume file or paste URL"
                    onChange={(url, meta) =>
                      setForm({
                        ...form,
                        resumeUrl: url,
                        resumeFileName: meta?.fileName || form.resumeFileName,
                      })
                    }
                  />

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Brief Cover Note
                    </label>
                    <textarea
                      rows={3}
                      value={form.coverLetter}
                      onChange={(e) => setForm({ ...form, coverLetter: e.target.value })}
                      placeholder="Highlight key machinery, software, or project experience..."
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B2A4A]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting || !activeJob}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#F28C28] hover:bg-[#D97516] text-white text-sm font-semibold rounded-md transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Submitting Application...' : 'Submit Application'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
