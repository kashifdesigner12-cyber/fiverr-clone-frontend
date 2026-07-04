"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ImagePlus,
  Video,
  FileText,
  UploadCloud,
  X,
  Check,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Trash2,
  Eye,
  Image as ImageIcon,
  Film,
  File,
  AlertCircle,
  Plus,
} from "lucide-react";

export default function GigGallery({ nextStep, prevStep, initialData = {} }) {
  const [images, setImages] = useState(initialData.images || []);
  const [video, setVideo] = useState(initialData.video || null);
  const [pdf, setPdf] = useState(initialData.pdf || null);
  const [previewImage, setPreviewImage] = useState(null);
  const [errors, setErrors] = useState({});

  const imageInputRef = useRef(null);
  const videoInputRef = useRef(null);
  const pdfInputRef = useRef(null);

  const MAX_IMAGES = 5;
  const MAX_VIDEO_SIZE = 75 * 1024 * 1024; // 75MB
  const MAX_PDF_SIZE = 10 * 1024 * 1024; // 10MB

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const validImages = files.filter((file) => {
      const validTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
      return validTypes.includes(file.type);
    });

    if (images.length + validImages.length > MAX_IMAGES) {
      setErrors({ images: `Maximum ${MAX_IMAGES} images allowed` });
      return;
    }

    const newImages = validImages.map((file) => ({
      id: Date.now() + Math.random(),
      file,
      url: URL.createObjectURL(file),
      name: file.name,
      size: file.size,
    }));

    setImages([...images, ...newImages]);
    setErrors({});
  };

  const removeImage = (id) => {
    setImages(images.filter((img) => img.id !== id));
  };

  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > MAX_VIDEO_SIZE) {
      setErrors({ video: "Video size must be less than 75MB" });
      return;
    }

    if (!file.type.startsWith("video/")) {
      setErrors({ video: "Please upload a valid video file" });
      return;
    }

    setVideo({
      file,
      url: URL.createObjectURL(file),
      name: file.name,
      size: file.size,
    });
    setErrors({});
  };

  const removeVideo = () => {
    setVideo(null);
  };

  const handlePdfUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > MAX_PDF_SIZE) {
      setErrors({ pdf: "PDF size must be less than 10MB" });
      return;
    }

    if (file.type !== "application/pdf") {
      setErrors({ pdf: "Please upload a PDF file" });
      return;
    }

    setPdf({
      file,
      url: URL.createObjectURL(file),
      name: file.name,
      size: file.size,
    });
    setErrors({});
  };

  const removePdf = () => {
    setPdf(null);
  };

  const validate = () => {
    const newErrors = {};

    if (images.length < 3) {
      newErrors.images = "Please upload at least 3 images";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    nextStep();
  };

  const formatSize = (bytes) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  const UploadCard = ({
    icon: Icon,
    title,
    description,
    accept,
    onChange,
    onRemove,
    items,
    isVideo = false,
    isPdf = false,
    error,
  }) => {
    const hasItems = isVideo ? video : isPdf ? pdf : images.length > 0;

    return (
      <motion.div
        whileHover={{ y: -4 }}
        className="bg-white border border-gray-200 rounded-3xl shadow-sm hover:shadow-xl transition-all overflow-hidden"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="rounded-xl bg-emerald-50 p-2.5">
              <Icon className="text-emerald-600" size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">{title}</h3>
              <p className="text-sm text-gray-500">{description}</p>
            </div>
          </div>

          {hasItems ? (
            <div className="space-y-3">
              {isVideo && video && (
                <div className="relative group">
                  <video
                    src={video.url}
                    className="w-full h-48 object-cover rounded-xl bg-gray-100"
                    controls
                  />
                  <button
                    onClick={onRemove}
                    className="absolute top-2 right-2 rounded-full bg-red-500 p-2 text-white shadow-lg transition hover:bg-red-600"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              )}

              {isPdf && pdf && (
                <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 border border-gray-200">
                  <div className="rounded-lg bg-red-50 p-3">
                    <FileText className="text-red-500" size={24} />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{pdf.name}</p>
                    <p className="text-sm text-gray-500">
                      {formatSize(pdf.size)}
                    </p>
                  </div>
                  <button
                    onClick={onRemove}
                    className="rounded-full bg-red-500 p-2 text-white transition hover:bg-red-600"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              )}

              {!isVideo && !isPdf && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {items.map((img) => (
                    <motion.div
                      key={img.id}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="relative group"
                    >
                      <img
                        src={img.url}
                        alt={img.name}
                        className="w-full h-24 sm:h-32 object-cover rounded-xl"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition rounded-xl flex items-center justify-center gap-2">
                        <button
                          onClick={() => setPreviewImage(img.url)}
                          className="rounded-full bg-white p-1.5 text-gray-700 transition hover:scale-110"
                        >
                          <Eye size={14} />
                        </button>
                        <button
                          onClick={() => removeImage(img.id)}
                          className="rounded-full bg-red-500 p-1.5 text-white transition hover:scale-110"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                  {items.length < MAX_IMAGES && (
                    <label className="flex items-center justify-center h-24 sm:h-32 rounded-xl border-2 border-dashed border-gray-300 cursor-pointer hover:border-emerald-400 hover:bg-emerald-50 transition">
                      <Plus size={24} className="text-gray-400" />
                      <input
                        type="file"
                        accept={accept}
                        onChange={onChange}
                        className="hidden"
                        multiple={!isVideo && !isPdf}
                      />
                    </label>
                  )}
                </div>
              )}
            </div>
          ) : (
            <label className="border-2 border-dashed border-gray-300 hover:border-emerald-400 rounded-2xl h-48 flex flex-col items-center justify-center cursor-pointer hover:bg-emerald-50 transition group">
              <UploadCloud
                className="text-gray-400 group-hover:text-emerald-600 transition"
                size={48}
              />
              <p className="mt-4 font-semibold text-gray-700 group-hover:text-emerald-700 transition">
                Click to Upload
              </p>
              <p className="text-sm text-gray-400 mt-1 text-center px-4">
                {accept}
              </p>
              <input
                type="file"
                accept={accept}
                onChange={onChange}
                className="hidden"
                multiple={!isVideo && !isPdf}
              />
            </label>
          )}

          {error && (
            <p className="mt-3 text-sm text-red-500 flex items-center gap-1">
              <AlertCircle size={14} />
              {error}
            </p>
          )}
        </div>
      </motion.div>
    );
  };

  return (
    <section className="min-h-screen py-8 sm:py-12 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="rounded-xl bg-emerald-100 p-2.5">
              <ImagePlus className="text-emerald-600" size={24} />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Gallery & Media
            </h2>
          </div>
          <p className="text-gray-600 max-w-2xl">
            Upload attractive images and videos to increase your sales and
            showcase your work
          </p>
        </motion.div>

        {/* Upload Cards */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Images */}
          <UploadCard
            icon={ImageIcon}
            title="Gig Images"
            description="JPG, PNG, WEBP (Max 5)"
            accept="image/*"
            onChange={handleImageUpload}
            onRemove={() => {}}
            items={images}
            error={errors.images}
          />

          {/* Video */}
          <UploadCard
            icon={Film}
            title="Gig Video"
            description="MP4 (Max 75MB)"
            accept="video/*"
            onChange={handleVideoUpload}
            onRemove={removeVideo}
            items={[]}
            isVideo={true}
            error={errors.video}
          />

          {/* PDF */}
          <UploadCard
            icon={File}
            title="Documents"
            description="PDF (Max 10MB)"
            accept=".pdf"
            onChange={handlePdfUpload}
            onRemove={removePdf}
            items={[]}
            isPdf={true}
            error={errors.pdf}
          />
        </div>

        {/* Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-12 bg-gradient-to-br from-emerald-50 to-emerald-100/50 border border-emerald-200 rounded-3xl p-6 sm:p-8"
        >
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-emerald-100 p-2 mt-0.5">
              <Sparkles size={20} className="text-emerald-600" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-emerald-800">
                📸 Tips for Better Gallery
              </h3>
              <ul className="mt-4 space-y-2.5 text-gray-700">
                <li className="flex items-start gap-2">
                  <Check
                    size={18}
                    className="text-emerald-500 mt-0.5 flex-shrink-0"
                  />
                  <span>
                    Upload at least 3 high-quality images to showcase your work
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check
                    size={18}
                    className="text-emerald-500 mt-0.5 flex-shrink-0"
                  />
                  <span>
                    Add a short introduction video to build trust with buyers
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check
                    size={18}
                    className="text-emerald-500 mt-0.5 flex-shrink-0"
                  />
                  <span>Showcase your previous work and portfolio samples</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check
                    size={18}
                    className="text-emerald-500 mt-0.5 flex-shrink-0"
                  />
                  <span>Use a clean and professional thumbnail image</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check
                    size={18}
                    className="text-emerald-500 mt-0.5 flex-shrink-0"
                  />
                  <span>
                    Upload portfolio PDF if available for more credibility
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-12 border-t border-gray-200 pt-8">
          <button
            onClick={prevStep}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl border-2 border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold transition flex items-center justify-center gap-2"
          >
            <ArrowLeft size={18} />
            Back
          </button>
          <button
            onClick={validate}
            className="w-full sm:w-auto px-10 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-semibold transition shadow-lg shadow-emerald-600/20 hover:shadow-xl flex items-center justify-center gap-2"
          >
            Continue
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* Image Preview Modal */}
      <AnimatePresence>
        {previewImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
            onClick={() => setPreviewImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-4xl max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={previewImage}
                alt="Preview"
                className="max-w-full max-h-[90vh] object-contain rounded-2xl"
              />
              <button
                onClick={() => setPreviewImage(null)}
                className="absolute -top-4 -right-4 rounded-full bg-red-500 p-2 text-white shadow-lg transition hover:bg-red-600"
              >
                <X size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
