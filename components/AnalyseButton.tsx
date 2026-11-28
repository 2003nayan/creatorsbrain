"use client";

import { useFormStatus } from "react-dom";

function AnalyseButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="min-h-11 shrink-0 cursor-pointer rounded-xl bg-[#ffc387] px-5 font-semibold text-[#211915] transition-colors hover:bg-[#ffd3a7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc387] disabled:cursor-wait disabled:opacity-70"
    >
      {pending ? "Opening…" : "Analyze video"}
    </button>
  );
}

export default AnalyseButton;
