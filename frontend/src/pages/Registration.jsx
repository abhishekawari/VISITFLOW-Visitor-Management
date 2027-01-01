import { useState } from "react";
import {
  UserPlus, User, Mail, Phone, Building2,
  CalendarDays, Clock, FileText, Send, RotateCcw,
  CheckCircle2, AlertCircle, Camera, Image, X
} from "lucide-react";

function Registration() {
  const initialForm = {
    name: "",
    email: "",
    phone: "",
    company: "",
    host: "",
    purpose: "",
    date: "",
    time: "",
  };

  const [form, setForm] = useState(initialForm);
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const API_URL =
    import.meta.env.VITE_API_URL ||
    "https://visitflow-backend.onrender.com";

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    setMessage("");
  };

  const handlePhotoChange = (e) => {
    const selectedFile = e.target.files?.[0];

    if (!selectedFile) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp"
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      setMessage("Please select JPG, PNG or WEBP image.");
      setMessageType("error");
      e.target.value = "";
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setMessage("Photo size must be less than 5 MB.");
      setMessageType("error");
      e.target.value = "";
      return;
    }

    setPhoto(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setMessage("");
    setMessageType("");
  };

  const removePhoto = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setPhoto(null);
    setPreview("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitting(true);
    setMessage("");
    setMessageType("");

    try {
      const token = localStorage.getItem("visitflow_token");

      if (!token) {
        throw new Error("Please login first to register a visitor.");
      }

      const formData = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value);
      });

      if (photo) {
        formData.append("photo", photo);
      }

      const response = await fetch(
        `${API_URL}/api/visitors`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed!");
      }

      setMessage(
        "Visitor registered successfully! Photo and details saved."
      );
      setMessageType("success");

      setForm(initialForm);
      removePhoto();

    } catch (error) {
      setMessage(error.message || "Backend connection failed!");
      setMessageType("error");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100";

  return (
    <div className="space-y-6 p-4 sm:p-8">

      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
          Visitor Management / Registration
        </p>

        <h2 className="mt-2 text-2xl font-bold text-slate-800">
          Register New Visitor
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Enter visitor information and upload a visitor photo.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">

        <div className="flex items-center gap-3 bg-gradient-to-r from-indigo-700 to-violet-600 p-6 text-white">
          <div className="rounded-xl bg-white/20 p-3">
            <UserPlus size={25} />
          </div>

          <div>
            <h3 className="font-bold">Visitor Information</h3>
            <p className="mt-1 text-xs text-indigo-100">
              Complete the details below.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 p-5 sm:p-8">

          <div>
            <h3 className="mb-4 font-bold text-slate-700">
              Personal Details
            </h3>

            <div className="grid gap-5 md:grid-cols-2">

              <label className="text-sm font-semibold">
                <User size={16} className="inline mr-2 text-indigo-600" />
                Full Name *
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  className={inputClass}
                />
              </label>

              <label className="text-sm font-semibold">
                <Mail size={16} className="inline mr-2 text-indigo-600" />
                Email Address *
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  className={inputClass}
                />
              </label>

              <label className="text-sm font-semibold">
                <Phone size={16} className="inline mr-2 text-indigo-600" />
                Mobile Number *
                <input
                  required
                  type="tel"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="10 digit mobile number"
                  className={inputClass}
                />
              </label>

              <label className="text-sm font-semibold">
                <Building2 size={16} className="inline mr-2 text-indigo-600" />
                Company / Organization
                <input
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="Company name"
                  className={inputClass}
                />
              </label>

            </div>
          </div>

          {/* VISITOR PHOTO UPLOAD */}

          <div className="border-t border-slate-100 pt-6">

            <h3 className="mb-4 font-bold text-slate-700">
              Visitor Photograph
            </h3>

            <div className="rounded-2xl border-2 border-dashed border-indigo-200 bg-indigo-50/50 p-5">

              {preview ? (
                <div className="flex flex-col items-center gap-3">

                  <img
                    src={preview}
                    alt="Visitor preview"
                    className="h-36 w-36 rounded-2xl border-4 border-white object-cover shadow-md"
                  />

                  <p className="text-sm font-semibold text-slate-700">
                    {photo?.name}
                  </p>

                  <button
                    type="button"
                    onClick={removePhoto}
                    className="flex items-center gap-2 rounded-lg bg-rose-100 px-4 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-200"
                  >
                    <X size={16} />
                    Remove Photo
                  </button>

                </div>
              ) : (
                <label className="flex cursor-pointer flex-col items-center text-center">

                  <div className="mb-3 rounded-full bg-indigo-100 p-4 text-indigo-600">
                    <Camera size={28} />
                  </div>

                  <span className="font-semibold text-slate-700">
                    Upload Visitor Photo
                  </span>

                  <span className="mt-2 text-xs text-slate-500">
                    JPG, PNG or WEBP • Maximum 5 MB
                  </span>

                  <span className="mt-4 flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white">
                    <Image size={16} />
                    Choose Photo
                  </span>

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handlePhotoChange}
                    className="hidden"
                  />

                </label>
              )}

            </div>
          </div>

          {/* VISIT DETAILS */}

          <div className="border-t border-slate-100 pt-6">

            <h3 className="mb-4 font-bold text-slate-700">
              Visit Details
            </h3>

            <div className="grid gap-5 md:grid-cols-2">

              <label className="text-sm font-semibold">
                <User size={16} className="inline mr-2 text-indigo-600" />
                Person to Meet *
                <input
                  required
                  name="host"
                  value={form.host}
                  onChange={handleChange}
                  placeholder="Employee / Host name"
                  className={inputClass}
                />
              </label>

              <label className="text-sm font-semibold">
                <FileText size={16} className="inline mr-2 text-indigo-600" />
                Purpose of Visit *
                <select
                  required
                  name="purpose"
                  value={form.purpose}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select purpose</option>
                  <option>Business Meeting</option>
                  <option>Interview</option>
                  <option>Official Work</option>
                  <option>Delivery</option>
                  <option>Personal Meeting</option>
                  <option>Other</option>
                </select>
              </label>

              <label className="text-sm font-semibold">
                <CalendarDays size={16} className="inline mr-2 text-indigo-600" />
                Visit Date *
                <input
                  required
                  type="date"
                  name="date"
                  min={new Date().toLocaleDateString("en-CA")}
                  value={form.date}
                  onChange={handleChange}
                  className={inputClass}
                />
              </label>

              <label className="text-sm font-semibold">
                <Clock size={16} className="inline mr-2 text-indigo-600" />
                Visit Time *
                <input
                  required
                  type="time"
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                  className={inputClass}
                />
              </label>

            </div>
          </div>

          {message && (
            <div className={`flex items-start gap-3 rounded-xl p-4 text-sm ${
              messageType === "success"
                ? "bg-emerald-50 text-emerald-700"
                : "bg-rose-50 text-rose-700"
            }`}>
              {messageType === "success"
                ? <CheckCircle2 size={20} />
                : <AlertCircle size={20} />
              }
              <span>{message}</span>
            </div>
          )}

          <div className="flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-6">

            <button
              type="button"
              disabled={submitting}
              onClick={() => {
                setForm(initialForm);
                removePhoto();
                setMessage("");
                setMessageType("");
              }}
              className="flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              <RotateCcw size={16} />
              Reset
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send size={16} />
              {submitting ? "Uploading..." : "Submit Registration"}
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}

export default Registration;