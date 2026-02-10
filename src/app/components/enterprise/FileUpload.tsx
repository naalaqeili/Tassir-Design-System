import { useState, useRef, useCallback } from "react";
import { Upload, X, File, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { GlassCard } from "../GlassCard";
import { TassirButton } from "../TassirButton";

export interface UploadedFile {
  id: string;
  file: File;
  progress: number;
  status: 'pending' | 'uploading' | 'success' | 'error';
  error?: string;
  url?: string;
}

interface FileUploadProps {
  accept?: string;
  multiple?: boolean;
  maxSize?: number; // in MB
  maxFiles?: number;
  onUpload: (files: File[]) => Promise<void>;
  onFileRemove?: (fileId: string) => void;
  disabled?: boolean;
}

export function FileUpload({
  accept,
  multiple = true,
  maxSize = 10,
  maxFiles = 10,
  onUpload,
  onFileRemove,
  disabled = false
}: FileUploadProps) {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const validateFiles = (files: File[]): { valid: File[]; errors: string[] } => {
    const errors: string[] = [];
    const valid: File[] = [];

    if (uploadedFiles.length + files.length > maxFiles) {
      errors.push(`Maximum ${maxFiles} files allowed`);
      return { valid: [], errors };
    }

    files.forEach(file => {
      if (file.size > maxSize * 1024 * 1024) {
        errors.push(`${file.name} exceeds ${maxSize}MB limit`);
      } else {
        valid.push(file);
      }
    });

    return { valid, errors };
  };

  const handleFiles = useCallback(async (files: FileList | null) => {
    if (!files || disabled) return;

    const fileArray = Array.from(files);
    const { valid, errors } = validateFiles(fileArray);

    if (errors.length > 0) {
      // Show errors (in real app, use toast notifications)
      console.error(errors);
      return;
    }

    // Add files to state
    const newFiles: UploadedFile[] = valid.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      file,
      progress: 0,
      status: 'pending',
    }));

    setUploadedFiles(prev => [...prev, ...newFiles]);

    // Start upload
    try {
      // Simulate upload progress
      newFiles.forEach(uf => {
        const interval = setInterval(() => {
          setUploadedFiles(prev =>
            prev.map(f =>
              f.id === uf.id && f.progress < 100
                ? { ...f, progress: Math.min(f.progress + 10, 100), status: 'uploading' }
                : f
            )
          );
        }, 200);

        setTimeout(() => {
          clearInterval(interval);
          setUploadedFiles(prev =>
            prev.map(f =>
              f.id === uf.id ? { ...f, status: 'success', progress: 100 } : f
            )
          );
        }, 2000);
      });

      await onUpload(valid);
    } catch (error) {
      newFiles.forEach(uf => {
        setUploadedFiles(prev =>
          prev.map(f =>
            f.id === uf.id
              ? { ...f, status: 'error', error: 'Upload failed' }
              : f
          )
        );
      });
    }
  }, [disabled, maxFiles, maxSize, onUpload, uploadedFiles.length]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleRemove = (fileId: string) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== fileId));
    onFileRemove?.(fileId);
  };

  const getStatusIcon = (status: UploadedFile['status']) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-5 h-5" style={{ color: '#10b981' }} />;
      case 'error':
        return <AlertCircle className="w-5 h-5" style={{ color: '#dc2626' }} />;
      case 'uploading':
        return <Loader2 className="w-5 h-5 animate-spin" style={{ color: 'var(--tassir-navy)' }} />;
      default:
        return <File className="w-5 h-5" style={{ color: 'var(--tassir-text-muted)' }} />;
    }
  };

  return (
    <div className="space-y-4">
      {/* Drop Zone */}
      <GlassCard
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`transition-all cursor-pointer ${
          isDragging ? 'ring-2' : ''
        }`}
        style={{
          ringColor: isDragging ? 'var(--tassir-navy)' : undefined,
          background: isDragging ? 'rgba(15, 29, 74, 0.05)' : undefined,
        }}
        onClick={() => !disabled && fileInputRef.current?.click()}
      >
        <div className="text-center py-12">
          <div
            className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
            style={{ background: 'rgba(15, 29, 74, 0.08)' }}
          >
            <Upload className="w-8 h-8" style={{ color: 'var(--tassir-navy)' }} />
          </div>
          
          <h3
            className="text-lg mb-2"
            style={{ color: 'var(--tassir-navy)', fontWeight: 600 }}
          >
            {isDragging ? 'Drop files here' : 'Upload files'}
          </h3>
          
          <p className="text-sm mb-4" style={{ color: 'var(--tassir-text-secondary)' }}>
            Drag and drop or click to browse
          </p>

          <div className="flex items-center justify-center gap-4 text-xs" style={{ color: 'var(--tassir-text-muted)' }}>
            <span>Max {maxSize}MB per file</span>
            <span>•</span>
            <span>Up to {maxFiles} files</span>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept={accept}
            multiple={multiple}
            onChange={(e) => handleFiles(e.target.files)}
            className="hidden"
            disabled={disabled}
          />
        </div>
      </GlassCard>

      {/* Uploaded Files List */}
      {uploadedFiles.length > 0 && (
        <div className="space-y-2">
          <h4
            className="text-sm mb-3"
            style={{ color: 'var(--tassir-text-secondary)', fontWeight: 600 }}
          >
            Uploaded Files ({uploadedFiles.length})
          </h4>
          
          {uploadedFiles.map((uploadedFile) => (
            <GlassCard key={uploadedFile.id} className="relative">
              <div className="flex items-center gap-3">
                {getStatusIcon(uploadedFile.status)}
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className="text-sm truncate"
                      style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}
                    >
                      {uploadedFile.file.name}
                    </span>
                    <span
                      className="text-xs flex-shrink-0 ml-2"
                      style={{ color: 'var(--tassir-text-muted)' }}
                    >
                      {formatFileSize(uploadedFile.file.size)}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  {uploadedFile.status === 'uploading' && (
                    <div
                      className="h-1.5 rounded-full overflow-hidden"
                      style={{ background: 'rgba(15, 29, 74, 0.1)' }}
                    >
                      <div
                        className="h-full transition-all duration-300"
                        style={{
                          width: `${uploadedFile.progress}%`,
                          background: 'var(--tassir-navy)',
                        }}
                      />
                    </div>
                  )}

                  {/* Error Message */}
                  {uploadedFile.status === 'error' && uploadedFile.error && (
                    <div className="text-xs" style={{ color: '#dc2626' }}>
                      {uploadedFile.error}
                    </div>
                  )}
                </div>

                {/* Remove Button */}
                {uploadedFile.status !== 'uploading' && (
                  <button
                    onClick={() => handleRemove(uploadedFile.id)}
                    className="p-1.5 rounded-lg hover:bg-opacity-80 transition-colors"
                    style={{ background: 'rgba(220, 38, 38, 0.1)' }}
                  >
                    <X className="w-4 h-4" style={{ color: '#dc2626' }} />
                  </button>
                )}
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
}
