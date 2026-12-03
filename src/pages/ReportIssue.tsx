import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Construction,
  Trash2,
  Droplets,
  Lightbulb,
  Waves,
  Landmark,
  Upload,
  X,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  MapPin,
} from 'lucide-react';
import { Layout } from '../components/Layout';
import { Card, PriorityBadge } from '../components/UI';
import { InteractiveMap } from '../components/InteractiveMap';
import { CATEGORY_META, WARDS } from '../data/mockData';
import { Complaint, IssueCategory, IssuePriority } from '../data/types';
import { useApp } from '../data/store';

const CATEGORY_ICONS: Record<IssueCategory, React.FC<{ className?: string }>> = {
  road_damage: Construction,
  garbage: Trash2,
  water_leakage: Droplets,
  streetlight: Lightbulb,
  drainage: Waves,
  infrastructure: Landmark,
};

const STEPS = ['Category', 'Details & Photos', 'Location', 'Priority & Review'];

export const ReportIssue: React.FC = () => {
  const { addComplaint } = useApp();

  const [step, setStep] = useState(0);
  const [category, setCategory] = useState<IssueCategory>('road_damage');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [address, setAddress] = useState('');
  const [ward, setWard] = useState(WARDS[1]);
  const [coords, setCoords] = useState({ x: 48, y: 42 });
  const [priority, setPriority] = useState<IssuePriority>('Medium');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<Complaint | null>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).slice(0, 3 - photos.length);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setPhotos((prev) => [...prev, reader.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleNext = () => {
    setError('');
    if (step === 1) {
      if (title.trim().length < 8) {
        setError('Please enter a descriptive title (at least 8 characters).');
        return;
      }
      if (description.trim().length < 20) {
        setError('Please provide a clear description (at least 20 characters).');
        return;
      }
    }
    if (step === 2 && address.trim().length < 5) {
      setError('Please enter the street address or nearest landmark.');
      return;
    }
    setStep((s) => Math.min(STEPS.length - 1, s + 1));
  };

  const handleSubmit = () => {
    const created = addComplaint({
      title,
      description,
      category,
      priority,
      location: { address, ward, x: coords.x, y: coords.y },
      photos,
    });
    setSubmitted(created);
  };

  if (submitted) {
    return (
      <Layout role="citizen" title="Report Submitted" subtitle="Your complaint is now live.">
        <Card className="mx-auto max-w-xl p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
            Complaint Logged Successfully
          </h2>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
            Reference ID{' '}
            <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
              {submitted.id}
            </span>{' '}
            has been routed to <span className="font-medium">{submitted.department}</span>.
          </p>
          <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50/70 p-4 text-left text-xs dark:border-slate-800 dark:bg-slate-900/60">
            <p className="font-semibold text-slate-900 dark:text-white">{submitted.title}</p>
            <p className="mt-1 text-slate-500">
              {submitted.location.address} • {submitted.location.ward}
            </p>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/citizen/complaints"
              className="rounded-lg bg-navy-800 px-4 py-2 text-xs font-medium text-white hover:bg-navy-700 dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              Track Complaint
            </Link>
            <button
              onClick={() => {
                setSubmitted(null);
                setStep(0);
                setTitle('');
                setDescription('');
                setPhotos([]);
                setAddress('');
              }}
              className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Submit Another Issue
            </button>
          </div>
        </Card>
      </Layout>
    );
  }

  return (
    <Layout
      role="citizen"
      title="Report a Civic Issue"
      subtitle="Provide accurate details and a map pin to speed up municipal dispatch."
    >
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 grid grid-cols-4 gap-2">
          {STEPS.map((label, idx) => (
            <div key={label} className="space-y-1.5">
              <div
                className={`h-1.5 rounded-full transition-colors ${
                  idx <= step ? 'bg-emerald-600' : 'bg-slate-200 dark:bg-slate-800'
                }`}
              />
              <p
                className={`text-[11px] font-medium ${
                  idx === step
                    ? 'text-slate-900 font-semibold dark:text-white'
                    : 'text-slate-500'
                }`}
              >
                {idx + 1}. {label}
              </p>
            </div>
          ))}
        </div>

        <Card className="p-6">
          {step === 0 && (
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                Select Issue Category
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Choose the category that best describes the problem.
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {(Object.keys(CATEGORY_META) as IssueCategory[]).map((key) => {
                  const Icon = CATEGORY_ICONS[key];
                  const active = category === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setCategory(key)}
                      className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-all ${
                        active
                          ? 'border-emerald-600 bg-emerald-50/50 ring-1 ring-emerald-600 dark:bg-emerald-950/30'
                          : 'border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700'
                      }`}
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                          active
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">
                          {CATEGORY_META[key].label}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                          {CATEGORY_META[key].description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Complaint Title <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Deep pothole cluster near Mercer Ave signal"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Detailed Description <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the severity, how long it has been present, and any safety risks..."
                  className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Attach Photographs (Optional, up to 3)
                </label>
                <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50/60 px-4 py-6 text-center hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900/40">
                  <Upload className="h-5 w-5 text-slate-400" />
                  <span className="mt-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                    Click to upload images
                  </span>
                  <span className="mt-0.5 text-[11px] text-slate-500">PNG or JPG up to 5MB</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>

                {photos.length > 0 && (
                  <div className="mt-3 grid grid-cols-3 gap-3">
                    {photos.map((src, i) => (
                      <div key={i} className="relative overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700">
                        <img src={src} alt={`Upload ${i + 1}`} className="h-24 w-full object-cover" />
                        <button
                          type="button"
                          onClick={() => setPhotos((prev) => prev.filter((_, idx) => idx !== i))}
                          className="absolute right-1.5 top-1.5 rounded-full bg-slate-900/75 p-1 text-white hover:bg-slate-900"
                          aria-label="Remove photo"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Street Address / Landmark <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="e.g., 145 Oakridge Blvd, near Public Library"
                    className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Municipal Ward
                  </label>
                  <select
                    value={ward}
                    onChange={(e) => setWard(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  >
                    {WARDS.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <p className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
                  <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                  Pin Exact Location on Map
                </p>
                <InteractiveMap
                  pickerMode
                  selectedCoords={coords}
                  onPickCoords={({ x, y, ward: detectedWard }) => {
                    setCoords({ x, y });
                    setWard(detectedWard);
                  }}
                  heightClass="h-64"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Select Issue Priority
                </label>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {(['Low', 'Medium', 'High', 'Critical'] as IssuePriority[]).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPriority(p)}
                      className={`rounded-lg border px-3 py-2.5 text-xs font-medium transition-all ${
                        priority === p
                          ? 'border-emerald-600 bg-emerald-50/60 text-emerald-900 ring-1 ring-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 space-y-2.5 text-xs dark:border-slate-800 dark:bg-slate-900/50">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    Submission Summary
                  </span>
                  <PriorityBadge priority={priority} />
                </div>
                <div className="grid gap-1.5 text-slate-600 dark:text-slate-400">
                  <p>
                    <span className="font-medium text-slate-800 dark:text-slate-200">Category:</span>{' '}
                    {CATEGORY_META[category].label}
                  </p>
                  <p>
                    <span className="font-medium text-slate-800 dark:text-slate-200">Title:</span>{' '}
                    {title}
                  </p>
                  <p>
                    <span className="font-medium text-slate-800 dark:text-slate-200">Location:</span>{' '}
                    {address} ({ward})
                  </p>
                  <p>
                    <span className="font-medium text-slate-800 dark:text-slate-200">Photos:</span>{' '}
                    {photos.length} attached
                  </p>
                </div>
              </div>
            </div>
          )}

          {error && (
            <p className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300">
              {error}
            </p>
          )}

          <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-4 dark:border-slate-800">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => {
                setError('');
                setStep((s) => Math.max(0, s - 1));
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </button>

            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 rounded-lg bg-navy-800 px-4 py-2 text-xs font-medium text-white hover:bg-navy-700 dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                Continue
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-5 py-2 text-xs font-medium text-white hover:bg-emerald-700"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Submit Complaint
              </button>
            )}
          </div>
        </Card>
      </div>
    </Layout>
  );
};
