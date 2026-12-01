import React, { useState, useEffect } from "react";
import {
  X,
  Palette,
  Sparkles,
  Phone,
  Upload,
  RotateCcw,
  Check,
  Image as ImageIcon,
  Trash2,
} from "lucide-react";
import {
  DEFAULT_BRAND_CONFIG,
  THEME_PRESETS,
  deriveThemeFromPrimary,
} from "../data/boutiqueData";
import MylaLogo from "./MylaLogo";

export default function AdminPanel({
  isOpen,
  onClose,
  config,
  onSave,
  onReset,
}) {
  const [activeTab, setActiveTab] = useState("brand");
  const [draft, setDraft] = useState(config);

  useEffect(() => {
    if (isOpen) {
      setDraft(config);
    }
  }, [isOpen, config]);

  if (!isOpen) return null;

  const updateField = (key, value) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateField("logoImage", reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSelectPreset = (preset) => {
    setDraft((prev) => ({
      ...prev,
      themePresetId: preset.id,
      primaryColor: preset.primaryColor,
      primaryDarkColor: preset.primaryDarkColor,
      softBgColor: preset.softBgColor,
      tintBgColor: preset.tintBgColor,
      tintStrongColor: preset.tintStrongColor,
      borderColor: preset.borderColor,
    }));
  };

  const handleCustomPrimaryChange = (hex) => {
    const derived = deriveThemeFromPrimary(hex);
    if (derived) {
      setDraft((prev) => ({ ...prev, ...derived }));
    } else {
      updateField("primaryColor", hex);
    }
  };

  const handleSaveSubmit = (e) => {
    e.preventDefault();
    onSave(draft);
    onClose();
  };

  const handleReset = () => {
    setDraft(DEFAULT_BRAND_CONFIG);
    onReset();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
        onClick={onClose}
      />

      {/* Responsive Modal / Mobile Bottom Sheet */}
      <form
        onSubmit={handleSaveSubmit}
        className="relative z-10 flex h-[86dvh] sm:h-auto sm:max-h-[90dvh] w-full sm:max-w-2xl flex-col rounded-t-2xl sm:rounded-2xl bg-white shadow-2xl overflow-hidden"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-neutral-200 px-4 sm:px-6 py-4 bg-neutral-50 shrink-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-serif-display text-xl sm:text-2xl font-bold text-neutral-900">
                Boutique Template Studio
              </h2>
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-semibold text-amber-800">
                Live Preview • Resets on Reload
              </span>
            </div>
            <p className="text-xs text-neutral-500 mt-0.5 truncate">
              Customize logo, theme &amp; contact details for any boutique pitch
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-neutral-500 hover:bg-neutral-200/70 hover:text-neutral-900 transition shrink-0"
            aria-label="Close admin panel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile-friendly 3-column Tabs */}
        <div className="grid grid-cols-3 border-b border-neutral-200 bg-white shrink-0">
          {[
            { id: "brand", label: "Brand & Logo", icon: Sparkles },
            { id: "theme", label: "Theme", icon: Palette },
            { id: "contact", label: "Contact", icon: Phone },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center justify-center gap-1.5 py-3 px-2 text-xs sm:text-sm font-semibold border-b-2 transition cursor-pointer ${
                  active
                    ? "border-neutral-900 text-neutral-900 bg-neutral-50/70"
                    : "border-transparent text-neutral-500 hover:text-neutral-800"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {activeTab === "brand" && (
            <div className="space-y-5">
              {/* Live Logo Preview */}
              <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 mb-2">
                    Live Logo Preview
                  </p>
                  <div
                    style={{
                      "--brand-primary": draft.primaryColor,
                    }}
                  >
                    <MylaLogo config={draft} />
                  </div>
                </div>
                {draft.logoImage && (
                  <button
                    type="button"
                    onClick={() => updateField("logoImage", "")}
                    className="inline-flex items-center gap-1.5 self-start sm:self-center rounded-md border border-rose-200 bg-white px-3 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Remove Image Logo
                  </button>
                )}
              </div>

              {/* Upload or Paste Image Logo */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700">
                  Custom Client Logo (Optional)
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <label className="inline-flex items-center justify-center gap-2 rounded-lg border border-dashed border-neutral-300 bg-neutral-50 hover:bg-neutral-100 px-4 py-2.5 text-xs font-semibold text-neutral-700 cursor-pointer shrink-0">
                    <Upload className="w-4 h-4" />
                    <span>Upload Logo File</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="hidden"
                    />
                  </label>
                  <div className="flex-1 flex items-center gap-2 rounded-lg border border-neutral-300 px-3 py-2 bg-white">
                    <ImageIcon className="w-4 h-4 text-neutral-400 shrink-0" />
                    <input
                      type="url"
                      value={
                        draft.logoImage.startsWith("data:")
                          ? ""
                          : draft.logoImage
                      }
                      onChange={(e) => updateField("logoImage", e.target.value)}
                      placeholder="Or paste logo image URL..."
                      className="w-full text-base sm:text-sm outline-none text-neutral-800 placeholder:text-neutral-400"
                    />
                  </div>
                </div>
                <p className="text-[11px] text-neutral-500">
                  Leave blank to use the stylized script wordmark below.
                </p>
              </div>

              {/* Script Text & Subtitle */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                    Script Brand Wordmark
                  </label>
                  <input
                    type="text"
                    value={draft.logoText}
                    onChange={(e) => updateField("logoText", e.target.value)}
                    placeholder="e.g. Myla, Kanya, Zara"
                    className="w-full min-h-[42px] rounded-lg border border-neutral-300 px-3.5 py-2 text-base sm:text-sm outline-none focus:border-neutral-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                    Logo Subtitle / City
                  </label>
                  <input
                    type="text"
                    value={draft.logoSubtitle}
                    onChange={(e) =>
                      updateField("logoSubtitle", e.target.value)
                    }
                    placeholder="e.g. BOUTIQUE • MADURAI"
                    className="w-full min-h-[42px] rounded-lg border border-neutral-300 px-3.5 py-2 text-base sm:text-sm outline-none focus:border-neutral-900"
                  />
                </div>
              </div>

              {/* Butterfly Toggle */}
              <label className="flex items-center justify-between rounded-xl border border-neutral-200 p-3.5 cursor-pointer">
                <div>
                  <p className="text-sm font-medium text-neutral-800">
                    Butterfly Accent Icon
                  </p>
                  <p className="text-xs text-neutral-500">
                    Show delicate butterfly flourish next to script logo
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={draft.showButterfly}
                  onChange={(e) =>
                    updateField("showButterfly", e.target.checked)
                  }
                  className="h-5 w-5 accent-neutral-900 rounded"
                />
              </label>

              {/* Announcement Text */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                  Top Announcement Bar Text
                </label>
                <input
                  type="text"
                  value={draft.announcementText}
                  onChange={(e) =>
                    updateField("announcementText", e.target.value)
                  }
                  className="w-full min-h-[42px] rounded-lg border border-neutral-300 px-3.5 py-2 text-base sm:text-sm outline-none focus:border-neutral-900"
                />
              </div>
            </div>
          )}

          {activeTab === "theme" && (
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-2.5">
                  Curated Boutique Presets
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {THEME_PRESETS.map((preset) => {
                    const selected = draft.themePresetId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleSelectPreset(preset)}
                        className={`flex items-center gap-2.5 rounded-xl border p-3 text-left transition cursor-pointer ${
                          selected
                            ? "border-neutral-900 bg-neutral-50 ring-1 ring-neutral-900"
                            : "border-neutral-200 hover:border-neutral-400"
                        }`}
                      >
                        <div className="flex -space-x-1.5 shrink-0">
                          <span
                            className="w-6 h-6 rounded-full border border-white shadow-xs"
                            style={{ backgroundColor: preset.primaryColor }}
                          />
                          <span
                            className="w-6 h-6 rounded-full border border-neutral-200"
                            style={{ backgroundColor: preset.tintStrongColor }}
                          />
                        </div>
                        <span className="text-xs font-semibold text-neutral-800 truncate">
                          {preset.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom Color Pickers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="rounded-xl border border-neutral-200 p-3.5 space-y-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700">
                    Primary Brand Color
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={draft.primaryColor}
                      onChange={(e) =>
                        handleCustomPrimaryChange(e.target.value)
                      }
                      className="h-10 w-14 rounded-md border border-neutral-200 cursor-pointer bg-white p-0.5"
                    />
                    <input
                      type="text"
                      value={draft.primaryColor}
                      onChange={(e) =>
                        handleCustomPrimaryChange(e.target.value)
                      }
                      className="flex-1 min-h-[40px] rounded-lg border border-neutral-300 px-3 text-base sm:text-sm font-mono uppercase outline-none focus:border-neutral-900"
                    />
                  </div>
                  <p className="text-[11px] text-neutral-500">
                    Automatically harmonizes soft backgrounds &amp; borders.
                  </p>
                </div>

                <div className="rounded-xl border border-neutral-200 p-3.5 space-y-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700">
                    Soft Background Tint
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={draft.softBgColor}
                      onChange={(e) => {
                        updateField("themePresetId", "custom");
                        updateField("softBgColor", e.target.value);
                        updateField("tintBgColor", e.target.value);
                      }}
                      className="h-10 w-14 rounded-md border border-neutral-200 cursor-pointer bg-white p-0.5"
                    />
                    <input
                      type="text"
                      value={draft.softBgColor}
                      onChange={(e) => {
                        updateField("themePresetId", "custom");
                        updateField("softBgColor", e.target.value);
                        updateField("tintBgColor", e.target.value);
                      }}
                      className="flex-1 min-h-[40px] rounded-lg border border-neutral-300 px-3 text-base sm:text-sm font-mono uppercase outline-none focus:border-neutral-900"
                    />
                  </div>
                  <p className="text-[11px] text-neutral-500">
                    Controls hero tint, newsletter &amp; footer surface.
                  </p>
                </div>
              </div>

              {/* Theme Preview Card */}
              <div
                className="rounded-xl p-4 border flex flex-wrap items-center justify-between gap-3"
                style={{
                  backgroundColor: draft.softBgColor,
                  borderColor: draft.borderColor,
                }}
              >
                <div>
                  <p
                    className="text-[10px] font-bold uppercase tracking-widest"
                    style={{ color: draft.primaryColor }}
                  >
                    PREVIEW ACCENT
                  </p>
                  <p className="font-serif-display text-xl text-neutral-900">
                    Elevate Your Style
                  </p>
                </div>
                <span
                  className="rounded-md px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white"
                  style={{ backgroundColor: draft.primaryColor }}
                >
                  SHOP NOW
                </span>
              </div>
            </div>
          )}

          {activeTab === "contact" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                    Boutique Full Name
                  </label>
                  <input
                    type="text"
                    value={draft.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    className="w-full min-h-[42px] rounded-lg border border-neutral-300 px-3.5 py-2 text-base sm:text-sm outline-none focus:border-neutral-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                    Phone Display Number
                  </label>
                  <input
                    type="text"
                    value={draft.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    className="w-full min-h-[42px] rounded-lg border border-neutral-300 px-3.5 py-2 text-base sm:text-sm outline-none focus:border-neutral-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                    WhatsApp Number (with country code)
                  </label>
                  <input
                    type="text"
                    value={draft.whatsappNumber}
                    onChange={(e) =>
                      updateField("whatsappNumber", e.target.value)
                    }
                    placeholder="917092133099"
                    className="w-full min-h-[42px] rounded-lg border border-neutral-300 px-3.5 py-2 text-base sm:text-sm outline-none focus:border-neutral-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={draft.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className="w-full min-h-[42px] rounded-lg border border-neutral-300 px-3.5 py-2 text-base sm:text-sm outline-none focus:border-neutral-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                  Store Address
                </label>
                <textarea
                  rows={2}
                  value={draft.address}
                  onChange={(e) => updateField("address", e.target.value)}
                  className="w-full rounded-lg border border-neutral-300 px-3.5 py-2 text-base sm:text-sm outline-none focus:border-neutral-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                    Showroom Eyebrow
                  </label>
                  <input
                    type="text"
                    value={draft.showroomEyebrow}
                    onChange={(e) =>
                      updateField("showroomEyebrow", e.target.value)
                    }
                    className="w-full min-h-[42px] rounded-lg border border-neutral-300 px-3.5 py-2 text-base sm:text-sm outline-none focus:border-neutral-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                    Showroom Heading
                  </label>
                  <input
                    type="text"
                    value={draft.showroomHeading}
                    onChange={(e) =>
                      updateField("showroomHeading", e.target.value)
                    }
                    className="w-full min-h-[42px] rounded-lg border border-neutral-300 px-3.5 py-2 text-base sm:text-sm outline-none focus:border-neutral-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                  Showroom Description
                </label>
                <textarea
                  rows={2}
                  value={draft.showroomDescription}
                  onChange={(e) =>
                    updateField("showroomDescription", e.target.value)
                  }
                  className="w-full rounded-lg border border-neutral-300 px-3.5 py-2 text-base sm:text-sm outline-none focus:border-neutral-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                  Footer Brand Bio
                </label>
                <textarea
                  rows={2}
                  value={draft.footerBio}
                  onChange={(e) => updateField("footerBio", e.target.value)}
                  className="w-full rounded-lg border border-neutral-300 px-3.5 py-2 text-base sm:text-sm outline-none focus:border-neutral-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                    Instagram URL
                  </label>
                  <input
                    type="url"
                    value={draft.instagram}
                    onChange={(e) => updateField("instagram", e.target.value)}
                    className="w-full min-h-[40px] rounded-lg border border-neutral-300 px-3 py-2 text-base sm:text-xs outline-none focus:border-neutral-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                    YouTube URL
                  </label>
                  <input
                    type="url"
                    value={draft.youtube}
                    onChange={(e) => updateField("youtube", e.target.value)}
                    className="w-full min-h-[40px] rounded-lg border border-neutral-300 px-3 py-2 text-base sm:text-xs outline-none focus:border-neutral-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                    Google Maps URL
                  </label>
                  <input
                    type="url"
                    value={draft.mapsUrl}
                    onChange={(e) => updateField("mapsUrl", e.target.value)}
                    className="w-full min-h-[40px] rounded-lg border border-neutral-300 px-3 py-2 text-base sm:text-xs outline-none focus:border-neutral-900"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Footer Actions */}
        <div className="border-t border-neutral-200 bg-neutral-50 px-4 sm:px-6 py-3.5 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-xs font-semibold text-neutral-700 hover:bg-neutral-100 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset to Myla Default
          </button>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-none rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-xs font-semibold text-neutral-700 hover:bg-neutral-100 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition cursor-pointer shadow-sm"
            >
              <Check className="w-4 h-4" />
              Save &amp; Apply
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
