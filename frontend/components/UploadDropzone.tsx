"use client";

import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "@clerk/nextjs";

export default function UploadDropzone() {
  const { userId, getToken } = useAuth();
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState("");
  const [isPasswordRequired, setIsPasswordRequired] = useState(false);
  const [status, setStatus] = useState<"idle" | "uploading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      // Check if it's a PDF to potentially show password field
      setIsPasswordRequired(selectedFile.type === "application/pdf");
      setStatus("idle");
      setMessage("");
    }
  };

  const handleUpload = async () => {
    if (!file || !userId) return;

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
    } catch (error: any) {
      setStatus("error");
      const serverError = error.response?.data?.detail;
      setMessage(serverError || "Upload failed. Please check the file and password.");
    }
  };

  return (
    <div className="mt-8">
      <div className="bg-sheet border border-dashed border-muted/50 rounded-lg p-6 focus-within:border-accent">
        {!file ? (
          <label className="block cursor-pointer text-center py-8">
            <span className="inline-flex h-10 px-4 items-center rounded-md bg-accent text-white font-semibold">
              Choose file
            </span>
            <span className="block mt-3 text-sm text-muted">PDF or CSV</span>
            <input type="file" className="sr-only" accept=".pdf,.csv" onChange={handleFileChange} />
          </label>
        ) : (
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-3 border-b border-rule pb-4">
              <div className="min-w-0">
                <p className="font-medium break-all">{file.name}</p>
                <p className="text-xs text-muted figures">{(file.size / 1024).toFixed(1)} KB</p>
              </div>
              <button type="button" onClick={() => setFile(null)} className="h-8 px-3 shrink-0 rounded-md border border-rule text-sm hover:bg-accent-soft">
                Remove
              </button>
            </div>

            {isPasswordRequired && (
              <label className="block text-sm font-medium">
                PDF password (leave empty if the file is not locked)
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1.5 w-full h-10 rounded-md border border-rule px-3 font-normal"
                />
              </label>
            )}

            <button
              type="button"
              onClick={handleUpload}
              disabled={status === "uploading"}
              className="w-full h-11 rounded-md bg-accent text-white font-semibold hover:bg-accent-hover disabled:opacity-60 disabled:cursor-wait"
            >
              {status === "uploading" ? "Reading statement…" : "Read statement"}
            </button>
          </div>
        )}
      </div>

      {status === "success" && (
        <p role="status" className="mt-4 border-l-4 border-credit bg-sheet px-4 py-3 text-sm">
          <strong className="text-credit">Done.</strong> {message}
        </p>
      )}

      {status === "error" && (
        <p role="alert" className="mt-4 border-l-4 border-debit bg-sheet px-4 py-3 text-sm">
          <strong className="text-debit">Upload failed.</strong> {message}
        </p>
      )}
    </div>
  );
}
