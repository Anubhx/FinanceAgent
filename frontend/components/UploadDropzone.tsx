"use client";

import React, { useState } from "react";
import Link from "next/link";
import axios from "axios";
import { SignInButton, useAuth } from "@clerk/nextjs";

export default function UploadDropzone() {
  const { userId, isLoaded, getToken } = useAuth();
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState("");
  const [isPasswordRequired, setIsPasswordRequired] = useState(false);
  const [status, setStatus] = useState<"idle" | "uploading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setIsPasswordRequired(
        selectedFile.type === "application/pdf" || selectedFile.name.toLowerCase().endsWith(".pdf")
      );
      setStatus("idle");
      setMessage("");
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    if (!userId) {
      setStatus("error");
      setMessage("Please sign in first to upload and save your statement.");
      return;
    }

    setStatus("uploading");
    const formData = new FormData();
    formData.append("file", file);
    formData.append("password", password);

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/upload`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${await getToken()}`,
          },
        }
      );

      if (response.data.success) {
        setStatus("success");
        setMessage(response.data.message);
        setFile(null);
        setPassword("");
      }
    } catch (error: unknown) {
      setStatus("error");
      const err = error as { response?: { data?: { detail?: string } } };
      const serverError = err.response?.data?.detail;
      setMessage(serverError || "Upload failed. Please check the file and password.");
    }
  };

  return (
    <div>
      <div className="rounded-2xl border border-rule bg-sheet p-5 sm:p-6">
        <div className="flex items-center justify-between text-xs text-muted font-mono mb-4">
          <span>statement file</span>
          <span>pdf / csv</span>
        </div>

        <div className="rounded-xl border border-dashed border-rule bg-paper p-6 transition-colors focus-within:border-accent hover:border-muted/50">
          {!file ? (
            <label className="block cursor-pointer text-center py-8">
              <span className="inline-flex h-11 px-5 items-center rounded-md bg-accent text-[#090b07] font-bold hover:bg-accent-hover whitespace-nowrap">
                Choose file
              </span>
              <span className="block mt-3 text-sm text-muted">
                Select a PDF or CSV bank statement from your device
              </span>
              <input type="file" className="sr-only" accept=".pdf,.csv" onChange={handleFileChange} />
            </label>
          ) : (
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3 border-b border-rule pb-4">
                <div className="min-w-0">
                  <p className="font-semibold break-all text-ink">{file.name}</p>
                  <p className="mt-0.5 font-mono text-xs text-muted figures">
                    {(file.size / 1024).toFixed(1)} KB
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setFile(null);
                    setPassword("");
                    setStatus("idle");
                    setMessage("");
                  }}
                  className="h-8 px-3 shrink-0 rounded-md border border-rule bg-sheet text-sm font-semibold hover:bg-accent-soft whitespace-nowrap cursor-pointer"
                >
                  Remove
                </button>
              </div>

              {isPasswordRequired && (
                <label className="block text-sm font-medium text-ink">
                  PDF password (leave blank if unlocked)
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter statement password"
                    className="mt-2 w-full h-11 rounded-md border border-rule bg-sheet px-3 text-ink placeholder:text-muted font-normal"
                  />
                </label>
              )}

              {isLoaded && !userId ? (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-rule bg-sheet px-4 py-3 text-sm">
                  <span className="text-muted">Sign in so Kuber can save transactions to your ledger.</span>
                  <SignInButton mode="modal">
                    <button
                      type="button"
                      className="h-9 px-4 rounded-md bg-accent text-[#090b07] font-bold hover:bg-accent-hover whitespace-nowrap cursor-pointer"
                    >
                      Sign in
                    </button>
                  </SignInButton>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleUpload}
                  disabled={status === "uploading"}
                  className="w-full h-11 rounded-md bg-accent text-[#090b07] font-bold hover:bg-accent-hover disabled:opacity-60 disabled:cursor-wait whitespace-nowrap cursor-pointer"
                >
                  {status === "uploading" ? "Reading statement..." : "Read statement"}
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {status === "success" && (
        <div role="status" className="mt-4 rounded-xl border border-rule border-l-4 border-l-credit bg-sheet px-4 py-3 text-sm flex flex-wrap items-center justify-between gap-3">
          <p>
            <strong className="text-credit">Done.</strong> {message}
          </p>
          <Link href="/dashboard" className="text-accent font-semibold hover:underline whitespace-nowrap">
            View dashboard
          </Link>
        </div>
      )}

      {status === "error" && (
        <p role="alert" className="mt-4 rounded-xl border border-rule border-l-4 border-l-debit bg-sheet px-4 py-3 text-sm">
          <strong className="text-debit">Upload failed.</strong> {message}
        </p>
      )}
    </div>
  );
}
