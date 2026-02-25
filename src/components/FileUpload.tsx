import React, { useState } from 'react';
import { Upload, X, FileText, Image as ImageIcon, CheckCircle2 } from 'lucide-react';

interface FileUploadProps {
  label: string;
  onUpload: (base64: string) => void;
  accept?: string;
  preview?: string;
  required?: boolean;
}

export const FileUpload: React.FC<FileUploadProps> = ({ label, onUpload, accept = "image/*,.pdf", preview, required }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      onUpload(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-2">
      <label className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em] flex items-center gap-1">
        {label} {required && <span className="text-vjx-red">*</span>}
      </label>
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          const file = e.dataTransfer.files[0];
          if (file) handleFile(file);
        }}
        className={`relative border-2 transition-all duration-300 flex flex-col items-center justify-center gap-4 cursor-pointer py-10 rounded-xl
          ${isDragging ? 'border-vjx-red bg-vjx-red/5' : 'border-white/10 hover:border-white/30 hover:bg-white/5'}
          ${preview ? 'border-emerald-500 bg-emerald-500/5' : ''}
        `}
        onClick={() => {
          const input = document.createElement('input');
          input.type = 'file';
          input.accept = accept;
          input.onchange = (e) => {
            const file = (e.target as HTMLInputElement).files?.[0];
            if (file) handleFile(file);
          };
          input.click();
        }}
      >
        {preview ? (
          <div className="flex flex-col items-center gap-2">
            {preview.startsWith('data:image') ? (
              <img src={preview} alt="Preview" className="w-20 h-20 object-cover rounded-lg shadow-xl" />
            ) : (
              <FileText className="w-10 h-10 text-emerald-500" />
            )}
            <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-500 flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> File Selected
            </span>
          </div>
        ) : (
          <>
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
              <Upload className="w-6 h-6 text-white/20" />
            </div>
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-white/40">Click or drag to upload</p>
              <p className="text-[10px] text-white/20 mt-1 uppercase tracking-widest">PDF, PNG, JPG up to 5MB</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
