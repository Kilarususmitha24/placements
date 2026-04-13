import React, { useRef, useEffect, useState } from 'react';

const CameraTest: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoOn, setIsVideoOn] = useState(false);
  const [error, setError] = useState<string>('');

  const startCamera = async () => {
    try {
      console.log('Requesting camera access...');
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: true,
        audio: true 
      });
      
      console.log('Got stream:', stream);
      
      if (videoRef.current) {
        console.log('Setting video stream to element...');
        videoRef.current.srcObject = stream;
        
        videoRef.current.onloadedmetadata = () => {
          console.log('Video loaded, playing...');
          videoRef.current?.play();
          setIsVideoOn(true);
        };
        
        videoRef.current.onerror = (e) => {
          console.error('Video error:', e);
          setError('Video error: ' + e);
        };
      }
    } catch (err) {
      console.error('Camera error:', err);
      setError('Error: ' + err);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
      setIsVideoOn(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">Camera Test</h1>
        
        <div className="bg-gray-800 rounded-xl p-6 mb-6">
          <div className="flex gap-4 mb-6">
            <button
              onClick={startCamera}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Start Camera
            </button>
            <button
              onClick={stopCamera}
              className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700"
            >
              Stop Camera
            </button>
          </div>
          
          {error && (
            <div className="bg-red-600 text-white p-4 rounded-lg mb-4">
              {error}
            </div>
          )}
          
          <div className="relative bg-black rounded-lg overflow-hidden" style={{ height: '400px' }}>
            {isVideoOn ? (
              <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                className="w-full h-full object-cover"
                style={{ transform: 'scaleX(-1)' }}
              />
            ) : (
              <div className="flex items-center justify-center h-full">
                <p className="text-gray-400">Camera is off</p>
              </div>
            )}
          </div>
          
          <div className="mt-4 text-white">
            Status: {isVideoOn ? 'Camera ON' : 'Camera OFF'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CameraTest;
