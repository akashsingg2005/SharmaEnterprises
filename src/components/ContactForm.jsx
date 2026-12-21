import { useState } from 'react';
import { Send, AlertCircle, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import { openWhatsApp } from '../utils/whatsapp';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    service: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanedPhone = formData.phone.replace(/\D/g, '');
    if (!cleanedPhone) {
      nextErrors.phone = 'Please enter your phone number.';
    } else if (cleanedPhone.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!formData.service) {
      nextErrors.service = 'Please select a service category.';
    }
    if (!formData.message.trim()) {
      nextErrors.message = 'Please enter your enquiry details.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const whatsappMessage = [
      'Hello Sharma Enterprises,',
      `Name: ${formData.fullName.trim()}`,
      `Phone: ${formData.phone.trim()}`,
      `Service Required: ${formData.service}`,
      `Message: ${formData.message.trim()}`,
    ].join('\n');

    openWhatsApp(whatsappMessage);
    setSubmitted(true);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h3 className="font-serif text-xl font-bold text-[#0B2344] sm:text-2xl">
        Send an Enquiry
      </h3>
      <p className="mt-1.5 text-sm text-[#64748B]">
        Fill in your details below to send your enquiry directly on WhatsApp.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        {/* Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-semibold text-[#0B2344]"
          >
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            className={`mt-1.5 block min-h-[44px] w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#0B2344] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              errors.fullName
                ? 'border-red-500 focus:ring-red-200'
                : 'border-slate-300 focus:border-[#0B2344] focus:ring-[#C89A32]/30'
            }`}
          />
          {errors.fullName && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-semibold text-[#0B2344]"
          >
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="e.g. 9296910012"
            className={`mt-1.5 block min-h-[44px] w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#0B2344] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              errors.phone
                ? 'border-red-500 focus:ring-red-200'
                : 'border-slate-300 focus:border-[#0B2344] focus:ring-[#C89A32]/30'
            }`}
          />
          {errors.phone && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        {/* Service Required */}
        <div>
          <label
            htmlFor="service"
            className="block text-sm font-semibold text-[#0B2344]"
          >
            Service Required <span className="text-red-600">*</span>
          </label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            className={`mt-1.5 block min-h-[44px] w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#0B2344] focus:outline-none focus:ring-2 ${
              errors.service
                ? 'border-red-500 focus:ring-red-200'
                : 'border-slate-300 focus:border-[#0B2344] focus:ring-[#C89A32]/30'
            }`}
          >
            <option value="">Select a service category</option>
            {SERVICES.map((svc) => (
              <option key={svc.id} value={svc.title}>
                {svc.title}
              </option>
            ))}
          </select>
          {errors.service && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.service}</span>
            </p>
          )}
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="message"
            className="block text-sm font-semibold text-[#0B2344]"
          >
            Message <span className="text-red-600">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us about your property, plot, or construction requirement..."
            className={`mt-1.5 block w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#0B2344] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              errors.message
                ? 'border-red-500 focus:ring-red-200'
                : 'border-slate-300 focus:border-[#0B2344] focus:ring-[#C89A32]/30'
            }`}
          />
          {errors.message && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        {submitted && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>Opening WhatsApp with your enquiry details...</span>
          </div>
        )}

        <button
          type="submit"
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0B2344] px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-sm hover:bg-[#142F55] transition-colors cursor-pointer"
        >
          <Send className="h-4 w-4 text-[#C89A32] shrink-0" />
          <span>Submit Enquiry via WhatsApp</span>
        </button>
      </form>
    </div>
  );
}
