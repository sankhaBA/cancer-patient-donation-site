import { useEffect } from "react";
import { HeartHandshake } from "lucide-react";

// Intentionally has no close button, backdrop click or Escape handling.
export default function TreatmentPausedModal() {
  // Stop the page behind the modal from scrolling
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4 backdrop-blur-md">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="treatment-paused-title"
        aria-describedby="treatment-paused-message"
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-xl"
      >
        <div
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-full"
          style={{ background: "#E6E6FA" }}
        >
          <HeartHandshake className="h-7 w-7" style={{ color: "#7C6A9C" }} aria-hidden />
        </div>
        <h1 id="treatment-paused-title" className="mt-5 text-2xl font-bold text-zinc-900">
          Treatments Temporarily Stopped
        </h1>
        <div id="treatment-paused-message" className="mt-4 space-y-3 leading-7 text-zinc-700">
          <p>Mindulee&apos;s treatments have been temporarily stopped.</p>
          <p>
            We sincerely thank you for your consideration and for your generous donations. Your
            kindness and support mean so much to us.
          </p>
        </div>
        <p className="mt-6 font-medium" style={{ color: "#7C6A9C" }}>
          With gratitude, Mindulee and family
        </p>
      </div>
    </div>
  );
}
