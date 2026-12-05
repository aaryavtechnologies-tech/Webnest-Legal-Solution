"use client";

import React, { useState } from "react";
import Image from "next/image";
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
        <div className="flex items-center gap-3.5 border border-[#E2DDD5] bg-[#F6F2EC] p-2.5">
          <div className="relative h-14 w-22 shrink-0 overflow-hidden border border-[#E2DDD5] bg-[#24252B] sm:h-16 sm:w-24">
            <Image
              src={selectedMedia.image}
              alt={selectedMedia.alt}
              fill
              sizes="120px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0 pr-1">
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#722F43]">
              {selectedMedia.categoryLabel}
            </span>
            <p className="mt-0.5 truncate text-sm font-semibold text-[#24252B]">
              {form.serviceRequired}
            </p>
            <p className="truncate text-xs text-[#77747A]">
              {selectedMedia.caption}
            </p>
          </div>
        </div>
      )}

      {/* Exact order: Full Name, Email Address, Phone Number, Service Required */}
      <div className={compact ? "space-y-4" : "grid grid-cols-1 gap-4 sm:grid-cols-2"}>
        <div>
          <label
            htmlFor={`fullName-${sourcePage}`}
            className="mb-1.5 block text-sm font-medium text-[#24252B]"
          >
            Full Name <span className="text-[#722F43]">*</span>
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
            className="w-full rounded-sm border border-[#E2DDD5] bg-white px-3.5 py-2.5 text-[15px] text-[#34343A] placeholder:text-[#77747A]/60 transition-colors focus:border-[#722F43] focus:outline-none focus:ring-1 focus:ring-[#722F43]"
          />
        </div>

        <div>
          <label
            htmlFor={`email-${sourcePage}`}
            className="mb-1.5 block text-sm font-medium text-[#24252B]"
          >
            Email Address <span className="text-[#722F43]">*</span>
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
            className="w-full rounded-sm border border-[#E2DDD5] bg-white px-3.5 py-2.5 text-[15px] text-[#34343A] placeholder:text-[#77747A]/60 transition-colors focus:border-[#722F43] focus:outline-none focus:ring-1 focus:ring-[#722F43]"
          />
        </div>
      </div>

      <div className={compact ? "space-y-4" : "grid grid-cols-1 gap-4 sm:grid-cols-2"}>
        <div>
          <label
            htmlFor={`phone-${sourcePage}`}
            className="mb-1.5 block text-sm font-medium text-[#24252B]"
          >
            Phone Number <span className="text-[#722F43]">*</span>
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
            className="w-full rounded-sm border border-[#E2DDD5] bg-white px-3.5 py-2.5 text-[15px] text-[#34343A] placeholder:text-[#77747A]/60 transition-colors focus:border-[#722F43] focus:outline-none focus:ring-1 focus:ring-[#722F43]"
          />
        </div>

        <div>
          <label
            htmlFor={`serviceRequired-${sourcePage}`}
            className="mb-1.5 block text-sm font-medium text-[#24252B]"
          >
            Service Required <span className="text-[#722F43]">*</span>
          </label>
          <select
            id={`serviceRequired-${sourcePage}`}
            name="serviceRequired"
            required
            value={form.serviceRequired}
            onChange={handleChange}
            className="w-full rounded-sm border border-[#E2DDD5] bg-white px-3.5 py-2.5 text-[15px] text-[#34343A] transition-colors focus:border-[#722F43] focus:outline-none focus:ring-1 focus:ring-[#722F43]"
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
          className="mb-1.5 block text-sm font-medium text-[#24252B]"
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
          className="w-full rounded-sm border border-[#E2DDD5] bg-white px-3.5 py-2.5 text-[15px] text-[#34343A] placeholder:text-[#77747A]/60 transition-colors focus:border-[#722F43] focus:outline-none focus:ring-1 focus:ring-[#722F43]"
        />
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-sm border border-[#722F43]/40 bg-[#722F43]/8 px-4 py-3 text-sm text-[#5A2434]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#722F43]" />
          <span>{feedback}</span>
        </div>
      )}

      {status === "success" && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-sm border border-[#C6A477] bg-[#F6F2EC] px-4 py-3 text-sm text-[#24252B]"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#722F43]" />
          <div>
            <p className="font-semibold text-[#24252B]">Enquiry Recorded</p>
            <p className="mt-0.5 text-[#34343A]">{feedback}</p>
            {referenceId && (
              <p className="mt-1 text-xs font-medium text-[#722F43]">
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
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#722F43] px-6 py-3.5 text-[14.5px] font-semibold tracking-wide text-white transition-colors duration-200 hover:bg-[#5A2434] disabled:cursor-not-allowed disabled:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A477] focus-visible:ring-offset-2"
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
          className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#24252B]/25 bg-[#F6F2EC] px-5 py-3.5 text-[14.5px] font-semibold text-[#24252B] transition-colors duration-200 hover:border-[#722F43] hover:text-[#722F43]"
        >
          <MessageCircle className="h-4 w-4 text-[#722F43]" />
          <span>WhatsApp Enquiry</span>
        </a>
      </div>

      <p className="text-xs leading-relaxed text-[#77747A]">
        Note: WebNest Legal Solutions is a private consultancy. This form collects your
        requirements so our advisors can assist you; it is not an official government
        registration form.
      </p>
    </form>
  );
}
