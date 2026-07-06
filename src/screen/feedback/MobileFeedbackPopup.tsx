"use client";
import { useUserFormSubmition } from "@/redux/services/content";
import { FORM_DEFINITION_IDS } from "@/shared/constants/contentId";
import showToast from "@/shared/utils/toast";
import React, { useEffect, useState } from "react";

const SUBMITTED_KEY = "feedback_form_submitted_v1";
const SEEN_KEY = "feedback_form_seen_v1";

export default function MobileFeedbackPopup() {
  const [showPopup, setShowPopup] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [hasShown, setHasShown] = useState<boolean>(() => {

    if (typeof window === "undefined") return false;
    try {
      return localStorage.getItem(SEEN_KEY) === "true" || false;
    } catch {
      return false;
    }
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isSubmitted = (): boolean => {
    if (typeof window === "undefined") return false;
    try {
      return localStorage.getItem(SUBMITTED_KEY) === "true";
    } catch {
      return false;
    }
  };

  useEffect(() => {
    if (isSubmitted()) return;

    const timer = setTimeout(() => {
      if (!hasShown) setShowPopup(true);
    }, 60000);
    return () => clearTimeout(timer);
  }, [hasShown]);

  useEffect(() => {
    if (isSubmitted()) return;

    const handleScroll = () => {
      if (hasShown) return;
      const scrollTop = window.scrollY;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      if (scrollPercent > 70) {
        setShowPopup(true);
        setHasShown(true);
        try {
          localStorage.setItem(SEEN_KEY, "true");
        } catch {}
        window.removeEventListener("scroll", handleScroll);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hasShown]);

  const [submitUserForm] = useUserFormSubmition();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const payload = {
      formDefinitionId: FORM_DEFINITION_IDS.FEEDBACK,
      submittedDataJson: JSON.stringify({
        name: name,
        email: email,
        FeedbackMessage: feedback,
      }),
      phoneNumber: mobile,
      description: "",
    };

    try {
      const response = await submitUserForm(payload);
      if (response?.data?.succeeded) {
        try {
          localStorage.setItem(SUBMITTED_KEY, "true");
        } catch {}
        setHasShown(true);
        showToast.success(
          "धन्यवाद! आपका फीडबैक हमें बेहतर बनने में मदद करेगा।"
        );
        setFeedback("");
        setName("");
        setEmail("");
        setMobile("");
        handleClose(true);
        return true;
      } else {
        showToast.error("Failed to submit form");
        return false;
      }
    } catch (error) {
      showToast.error("Something went wrong");
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = (submittedClose = false) => {
    setShowPopup(false);
    setHasShown(true);
    try {
      if (submittedClose) {
        localStorage.setItem(SUBMITTED_KEY, "true");
      } else {
        localStorage.setItem(SEEN_KEY, "true");
      }
    } catch {}
  };
  const allowManualOpen = true;

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => {
          if (!allowManualOpen && isSubmitted()) return;
          setShowPopup(true);
        }}
        className="fixed bottom-20 right-4 px-3 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg z-50 text-xs sm:text-sm flex items-center gap-1 sm:gap-2 font-semibold border border-white/20 hover:opacity-90 active:scale-95 transition-all"
      >
        💬 Feedback
      </button>

      {/* Popup */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-80 p-3 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-[90%] sm:max-w-md border border-gray-200 animate-slideUp">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-t-2xl p-4 text-center">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-xl text-white">💬</span>
              </div>
              <h2 className="text-base sm:text-lg font-bold text-white mb-1">
                Share Your Valuable Thoughts
              </h2>
              <p className="text-blue-100 text-xs">
                Help us improve your experience
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-4 space-y-3 text-sm">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Your Feedback *
                </label>
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Tell us how we can improve..."
                  className="w-full border border-gray-800 rounded-lg p-2 text-xs focus:border-blue-500 focus:ring-1 focus:ring-blue-200 resize-none transition-all"
                  rows={3}
                  required
                />
              </div>

              <p className="text-[11px] text-gray-600">
                आपका सुझाव हमारे लिए क़ीमती है। अगर आप यह फॉर्म भरते हैं, तो हम
                आपके सुझाव पर काम करेंगे और आपको अपडेट की जानकारी देंगे।
                (Optional)
              </p>
              <p className="text-[11px] text-gray-500">
                This form is optional — you can skip it if you want.
              </p>

              {/* Name */}
              <div>
                <label className="block text-xs text-gray-800 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full border border-gray-600 rounded-lg p-2 text-xs focus:border-blue-500 focus:ring-1 focus:ring-blue-200"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs text-gray-600 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="w-full border border-gray-600 rounded-lg p-2 text-xs focus:border-blue-500 focus:ring-1 focus:ring-blue-200"
                />
              </div>

              {/* Mobile */}
              <div>
                <label className="block text-xs text-gray-600 mb-1">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full border border-gray-600 rounded-lg p-2 text-xs focus:border-blue-500 focus:ring-1 focus:ring-blue-200"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-2 pt-1">
                <button
                  type="submit"
                  disabled={!feedback.trim() || isSubmitting}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg text-xs font-semibold hover:opacity-90 disabled:opacity-50 active:scale-95 transition-all"
                >
                  {isSubmitting ? "Submitting..." : "Submit"}
                </button>
                <button
                  type="button"
                  onClick={() => handleClose(false)}
                  className="flex-1 bg-gray-100 text-gray-600 py-2 rounded-lg text-xs font-semibold hover:bg-gray-200 active:scale-95 transition-all"
                >
                  Later
                </button>
              </div>

              <p className="text-[10px] text-gray-400 text-center pt-1">
                Your information is safe with us.
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
