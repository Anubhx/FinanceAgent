import UploadDropzone from "@/components/UploadDropzone";

export default function UploadPage() {
  return (
    <div className="max-w-xl mx-auto px-5 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Upload a statement</h1>
      <p className="mt-2 text-muted">
        PDF or CSV from most major Indian banks. A PDF password is used to open the file and is not stored.
      </p>
      <UploadDropzone />
    </div>
  );
}
