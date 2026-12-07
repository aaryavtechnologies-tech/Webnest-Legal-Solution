"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, Send, MessageCircle, Loader2 } from "lucide-react";
import { ALL_SERVICE_NAMES, SITE_INFO } from "@/data/site-config";
import { getMediaByServiceName } from "@/data/service-media";

interface EnquiryFormProps {
  defaultService?: string;
  sourcePage?: string;
  compact?: boolean;
  showReasonPreview?: boolean;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  serviceRequired: string;
  message: string;
}

const QUICK_SERVICE_PILLS = [
  { label: "Company Incorporation", value: "Private Limited Company Registration" },
  { label: "GST & Tax", value: "GST Registration" },
  { label: "FSSAI License", value: "FSSAI Registration" },
  { label: "Trademark & IP", value: "Trademark Registration" },
  { label: "Legal Drafting", value: "Drafting and Filing" },
  { label: "Website Setup", value: "Create Your Website" },
];

export default function EnquiryForm({
  defaultService = "",
  sourcePage = "Homepage",
  compact = false,
  showReasonPreview = true,
}: EnquiryFormProps) {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    phone: "",
    email: "",
    serviceRequired: defaultService || ALL_SERVICE_NAMES[0],
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState<string>("");
  const [referenceId, setReferenceId] = useState<string>("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status === "error") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");
    setReferenceId("");

    try {
      const response = await fetch("/api/enquiries/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          serviceRequired: form.serviceRequired,
          message: form.message.trim(),
          sourcePage,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.error ||
            "We could not submit your enquiry right now. Please check your details or call us directly."
        );
        return;
      }

      setStatus("success");
      setReferenceId(data.referenceId || "");
      setFeedback(
        data.message ||
          "Your enquiry has been recorded. A WebNest Legal Solutions advisor will contact you shortly."
      );
      setForm({
        fullName: "",
        phone: "",
        email: "",
        serviceRequired: defaultService || ALL_SERVICE_NAMES[0],
        message: "",
      });
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while sending your enquiry. Please try again or reach us directly on WhatsApp or phone."
      );
    }
  };

  const whatsappUrl = `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello WebNest Legal Solutions, I would like consultancy assistance regarding: ${form.serviceRequired}${
      form.fullName ? ` (Name: ${form.fullName})` : ""
    }.`
  )}`;

  const selectedMedia = getMediaByServiceName(form.serviceRequired);

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {showReasonPreview && (
        <div className="space-y-2 border-b border-[#E2E8F0] pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1E3A8A]">
              Quick Select Practice Area
            </span>
            <span className="text-xs font-medium text-[#64748B]">
              {selectedMedia.categoryLabel}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {QUICK_SERVICE_PILLS.map((pill) => {
              const active = form.serviceRequired === pill.value;
              return (
                <button
                  key={pill.value}
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({ ...prev, serviceRequired: pill.value }))
                  }
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] ${
                    active
                      ? "bg-[#112240] text-[#E5C76B]"
                      : "border border-[#E2E8F0] bg-[#F8FAFC]/70 text-[#1E293B] hover:border-[#D4AF37] hover:bg-[#F8FAFC]"
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Exact order: Full Name, Email Address, Phone Number, Service Required */}
      <div className={compact ? "space-y-4" : "grid grid-cols-1 gap-4 sm:grid-cols-2"}>
        <div>
          <label
            htmlFor={`fullName-${sourcePage}`}
            className="mb-1.5 block text-sm font-medium text-[#112240]"
          >
            Full Name <span className="text-[#1E3A8A]">*</span>
          </label>
          <input
            id={`fullName-${sourcePage}`}
            name="fullName"
            type="text"
            required
            autoComplete="name"
            value={form.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            className="w-full rounded-sm border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-[15px] text-[#1E293B] placeholder:text-[#64748B]/60 transition-colors focus:border-[#1E3A8A] focus:outline-none focus:ring-1 focus:ring-[#1E3A8A]"
          />
        </div>

        <div>
          <label
            htmlFor={`email-${sourcePage}`}
            className="mb-1.5 block text-sm font-medium text-[#112240]"
          >
            Email Address <span className="text-[#1E3A8A]">*</span>
          </label>
          <input
            id={`email-${sourcePage}`}
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@company.com"
            className="w-full rounded-sm border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-[15px] text-[#1E293B] placeholder:text-[#64748B]/60 transition-colors focus:border-[#1E3A8A] focus:outline-none focus:ring-1 focus:ring-[#1E3A8A]"
          />
        </div>
      </div>

      <div className={compact ? "space-y-4" : "grid grid-cols-1 gap-4 sm:grid-cols-2"}>
        <div>
          <label
            htmlFor={`phone-${sourcePage}`}
            className="mb-1.5 block text-sm font-medium text-[#112240]"
          >
            Phone Number <span className="text-[#1E3A8A]">*</span>
          </label>
          <input
            id={`phone-${sourcePage}`}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 98XXXXXXXX"
            className="w-full rounded-sm border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-[15px] text-[#1E293B] placeholder:text-[#64748B]/60 transition-colors focus:border-[#1E3A8A] focus:outline-none focus:ring-1 focus:ring-[#1E3A8A]"
          />
        </div>

        <div>
          <label
            htmlFor={`serviceRequired-${sourcePage}`}
            className="mb-1.5 block text-sm font-medium text-[#112240]"
          >
            Service Required <span className="text-[#1E3A8A]">*</span>
          </label>
          <select
            id={`serviceRequired-${sourcePage}`}
            name="serviceRequired"
            required
            value={form.serviceRequired}
            onChange={handleChange}
            className="w-full rounded-sm border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-[15px] text-[#1E293B] transition-colors focus:border-[#1E3A8A] focus:outline-none focus:ring-1 focus:ring-[#1E3A8A]"
          >
            {ALL_SERVICE_NAMES.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor={`message-${sourcePage}`}
          className="mb-1.5 block text-sm font-medium text-[#112240]"
        >
          Message
        </label>
        <textarea
          id={`message-${sourcePage}`}
          name="message"
          rows={compact ? 3 : 4}
          value={form.message}
          onChange={handleChange}
          placeholder="Briefly share your business structure, timeline, or compliance requirement..."
          className="w-full rounded-sm border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-[15px] text-[#1E293B] placeholder:text-[#64748B]/60 transition-colors focus:border-[#1E3A8A] focus:outline-none focus:ring-1 focus:ring-[#1E3A8A]"
        />
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-sm border border-[#1E3A8A]/40 bg-[#1E3A8A]/8 px-4 py-3 text-sm text-[#172554]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A8A]" />
          <span>{feedback}</span>
        </div>
      )}

      {status === "success" && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-sm border border-[#D4AF37] bg-[#F8FAFC] px-4 py-3 text-sm text-[#112240]"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A8A]" />
          <div>
            <p className="font-semibold text-[#112240]">Enquiry Recorded</p>
            <p className="mt-0.5 text-[#1E293B]">{feedback}</p>
            {referenceId && (
              <p className="mt-1 text-xs font-medium text-[#1E3A8A]">
                Reference ID: <span className="font-mono">{referenceId}</span>
              </p>
            )}
          </div>
        </div>
      )}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#1E3A8A] px-6 py-3.5 text-[14.5px] font-semibold tracking-wide text-white transition-colors duration-200 hover:bg-[#172554] disabled:cursor-not-allowed disabled:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Submitting Enquiry...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Submit Enquiry</span>
            </>
          )}
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#112240]/25 bg-[#F8FAFC] px-5 py-3.5 text-[14.5px] font-semibold text-[#112240] transition-colors duration-200 hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
        >
          <MessageCircle className="h-4 w-4 text-[#1E3A8A]" />
          <span>WhatsApp Enquiry</span>
        </a>
      </div>

      <p className="text-xs leading-relaxed text-[#64748B]">
        Note: WebNest Legal Solutions is a private consultancy. This form collects your
        requirements so our advisors can assist you; it is not an official government
        registration form.
      </p>
    </form>
  );
}
