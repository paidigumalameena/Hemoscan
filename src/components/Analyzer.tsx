import React, { useState, useRef } from 'react';
import { Upload, Camera, X, Loader2, Image as ImageIcon } from 'lucide-react';
import { AnalysisResult } from '../types';
import { analyzeImage } from '../services/geminiService';

interface AnalyzerProps {
  isAnalyzing: boolean;
  setIsAnalyzing: (val: boolean) => void;
  setResult: (result: AnalysisResult | null) => void;
  setError: (error: string | null) => void;
}

export function Analyzer({ isAnalyzing, setIsAnalyzing, setResult, setError }: AnalyzerProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      streamRef.current = stream;
      setIsCameraActive(true);
      setSelectedImage(null);
      setResult(null);
      setError(null);
    } catch (err) {
      setError("Unable to access camera. Please ensure permissions are granted.");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
  };

  const captureImage = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setSelectedImage(dataUrl);
        stopCamera();
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setResult(null);
        setError(null);
        stopCamera();
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;
    
    setIsAnalyzing(true);
    setError(null);
    
    try {
      const result = await analyzeImage(selectedImage);
      setResult({ ...result, imageUrl: selectedImage });
    } catch (err: any) {
      setError(err.message || "Failed to analyze image. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const clearImage = () => {
    setSelectedImage(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900">Start Analysis</h2>
        <p className="text-slate-500 mt-2">Upload or capture an image of the eye conjunctiva (inner lower eyelid) or fingernail bed.</p>
      </div>

      {!selectedImage && !isCameraActive && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="relative flex flex-col items-center justify-center p-8 border-2 border-dashed border-slate-300 rounded-2xl hover:border-rose-400 hover:bg-rose-50 transition-colors cursor-pointer group">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
              <Upload className="w-6 h-6 text-slate-600 group-hover:text-rose-600" />
            </div>
            <span className="font-medium text-slate-900">Upload Image</span>
            <span className="text-sm text-slate-500 mt-1">JPEG, PNG up to 10MB</span>
            <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
          </label>

          <button 
            onClick={startCamera}
            className="relative flex flex-col items-center justify-center p-8 border-2 border-slate-200 rounded-2xl hover:border-rose-400 hover:bg-rose-50 transition-colors group"
          >
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
              <Camera className="w-6 h-6 text-slate-600 group-hover:text-rose-600" />
            </div>
            <span className="font-medium text-slate-900">Use Camera</span>
            <span className="text-sm text-slate-500 mt-1">Take a picture directly</span>
          </button>
        </div>
      )}

      {isCameraActive && (
        <div className="relative rounded-2xl overflow-hidden bg-slate-900 aspect-video flex items-center justify-center">
          <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
          
          <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-4">
            <button 
              onClick={stopCamera}
              className="px-6 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white rounded-full font-medium transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={captureImage}
              className="px-8 py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-full font-medium shadow-lg transition-colors flex items-center gap-2"
            >
              <Camera className="w-5 h-5" />
              Capture
            </button>
          </div>
        </div>
      )}

      {selectedImage && (
        <div className="space-y-6">
          <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 aspect-video flex items-center justify-center">
            <img src={selectedImage} alt="Selected for analysis" className="max-w-full max-h-[400px] object-contain" />
            {!isAnalyzing && (
              <button 
                onClick={clearImage}
                className="absolute top-4 right-4 p-2 bg-white/80 hover:bg-white backdrop-blur-sm rounded-full text-slate-700 shadow-sm transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            )}
            
            {isAnalyzing && (
              <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm flex flex-col items-center justify-center text-white">
                <Loader2 className="w-10 h-10 animate-spin mb-4" />
                <p className="font-medium text-lg">Analyzing Image...</p>
                <p className="text-sm opacity-80 mt-2">Extracting RGB features and evaluating hemoglobin levels</p>
              </div>
            )}
          </div>

          {!isAnalyzing && (
            <div className="flex justify-center">
              <button 
                onClick={handleAnalyze}
                className="px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-semibold shadow-lg transition-all hover:scale-105 flex items-center gap-2 text-lg"
              >
                <ImageIcon className="w-5 h-5" />
                Analyze Hemoglobin Level
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
