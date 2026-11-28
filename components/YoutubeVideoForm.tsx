"use client";

import { useActionState, useRef, useState } from "react";
import Form from "next/form";
import { Link2 } from "lucide-react";
import AnalyseButton from "./AnalyseButton";
import { analyseYoutubeVideo } from "@/actions/analyseYoutubeVideo";

const exampleUrl = "https://www.youtube.com/watch?v=wUh9jomHZp4";

export default function YoutubeVideoForm() {
  const [error, formAction, pending] = useActionState(analyseYoutubeVideo, null);
  const [url, setUrl] = useState("");
  const [showError, setShowError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <Form
      action={formAction}
      className="mx-auto mt-8 max-w-xl rounded-2xl bg-[#10121a] p-3 text-left text-white sm:p-4"
      onSubmit={() => setShowError(true)}
    >
      <label htmlFor="video-url" className="mb-2 ml-1 block text-sm font-medium">
        YouTube video link
      </label>
      <div className="flex flex-col gap-2 rounded-2xl border border-white/15 bg-[#202330] p-2 focus-within:border-[#ffc387] sm:flex-row">
        <div className="flex min-w-0 flex-1 items-center gap-3 px-2">
          <Link2 aria-hidden="true" className="size-5 shrink-0 text-[#a6a8b8]" />
          <input
            ref={inputRef}
            id="video-url"
            name="url"
            type="text"
            inputMode="url"
            autoComplete="url"
            required
            readOnly={pending}
            value={url}
            onChange={(event) => {
              setUrl(event.target.value);
              setShowError(false);
            }}
            aria-invalid={showError && !!error}
            aria-describedby={showError && error ? "video-url-error" : undefined}
            placeholder="Paste a YouTube link"
            className="min-w-0 flex-1 bg-transparent py-3 text-white outline-none placeholder:text-[#a6a8b8]"
          />
        </div>
        <AnalyseButton />
      </div>
      <p id="video-url-error" role="alert" className={showError && error ? "mt-2 text-sm text-[#ffafac]" : "sr-only"}>
        {showError && !pending ? error : null}
      </p>
      <button
        type="button"
        disabled={pending}
        onClick={() => {
          setUrl(exampleUrl);
          setShowError(false);
          inputRef.current?.focus();
        }}
        className="ml-1 mt-1 min-h-11 cursor-pointer rounded-md text-sm font-semibold text-[#ffc387] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc387] disabled:opacity-60"
      >
        Try an example
      </button>
    </Form>
  );
}
