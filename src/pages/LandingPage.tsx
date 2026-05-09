/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { processFile } from '../lib/fileProcessor';

export default function LandingPage() {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(async (file: File) => {
    setIsProcessing(true);
    try {
      await processFile(file);
      navigate('/dashboard');
    } catch (error) {
      console.error('File processing failed:', error);
      setIsProcessing(false);
    }
  }, [navigate]);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const onFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }, [handleFile]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="text-center p-12 max-w-lg">
        <h1 className="text-4xl font-bold mb-16 tracking-tight text-gray-900">
          バラバラの Excel、まとめます。
        </h1>
        
        <div 
          onDragOver={(e) => e.preventDefault()}
          onDrop={onDrop}
          className={`border-2 border-dashed rounded-xl p-16 mb-8 flex flex-col items-center gap-4 transition ${
            isProcessing ? 'border-blue-400 bg-blue-50' : 'border-gray-300 hover:bg-gray-50'
          } cursor-pointer`}
          onClick={() => fileInputRef.current?.click()}
        >
          {isProcessing ? (
            <>
              <div className="animate-spin text-4xl">⏳</div>
              <p className="text-xl font-medium text-blue-800">処理中...</p>
            </>
          ) : (
            <>
              <span className="text-4xl">📁</span>
              <p className="text-xl font-medium">ここにファイルをドロップ</p>
              <p className="text-gray-500 text-sm">.xlsx / .xls / .csv</p>
              <span className="text-sm font-semibold text-blue-600 mt-2">またはクリックして選択</span>
            </>
          )}
        </div>
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={onFileChange} 
          className="hidden" 
          accept=".xlsx, .xls, .csv" 
        />
        
        <button onClick={() => navigate('/dashboard')} className="text-blue-600 hover:text-blue-800 font-medium cursor-pointer">
          まずはサンプルで見てみる →
        </button>
      </div>
    </div>
  );
}
