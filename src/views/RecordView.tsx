import React, { useState, useRef, useEffect } from 'react';
import { Mic, Square, Play, Pause, Trash2, Download, ListMusic, Settings2, Bluetooth, Sliders, Radio } from 'lucide-react';

interface Recording {
  id: string;
  url: string;
  name: string;
  date: number;
  duration: number;
  quality: string;
}

export const RecordView: React.FC = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  
  const [recordings, setRecordings] = useState<Recording[]>([]);
  const [activeRecordingId, setActiveRecordingId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackTime, setPlaybackTime] = useState(0);

  // Audio Settings State
  const [showSettings, setShowSettings] = useState(false);
  const [audioDevices, setAudioDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>('default');
  const [quality, setQuality] = useState<'high' | 'medium' | 'low'>('high');
  const [audioMode, setAudioMode] = useState<'voice' | 'studio'>('voice');
  const [useCompressor, setUseCompressor] = useState(false);
  const [coverage, setCoverage] = useState<'standard' | 'room'>('standard');

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationRef = useRef<number | null>(null);

  // Fetch available audio devices (microphones, bluetooth, etc.)
  useEffect(() => {
    const getDevices = async () => {
      try {
        // Request initial permission to ensure device labels are exposed
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach(track => track.stop()); // Stop immediately

        const devices = await navigator.mediaDevices.enumerateDevices();
        const audioInputs = devices.filter(device => device.kind === 'audioinput');
        setAudioDevices(audioInputs);
        
        if (audioInputs.length > 0 && selectedDeviceId === 'default') {
          // Find default or first available
          const defaultDevice = audioInputs.find(d => d.deviceId === 'default') || audioInputs[0];
          setSelectedDeviceId(defaultDevice.deviceId);
        }
      } catch (err) {
        console.error("Error enumerating devices:", err);
      }
    };

    getDevices();
    
    // Listen for new devices (e.g., plugging in a USB mic or connecting Bluetooth)
    navigator.mediaDevices.addEventListener('devicechange', getDevices);
    return () => {
      navigator.mediaDevices.removeEventListener('devicechange', getDevices);
    };
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  useEffect(() => {
    if (audioRef.current) {
      const audio = audioRef.current;
      const updateTime = () => setPlaybackTime(audio.currentTime);
      const onEnded = () => setIsPlaying(false);

      audio.addEventListener('timeupdate', updateTime);
      audio.addEventListener('ended', onEnded);

      return () => {
        audio.removeEventListener('timeupdate', updateTime);
        audio.removeEventListener('ended', onEnded);
      };
    }
  }, [activeRecordingId]);

  const startRecording = async () => {
    try {
      // Configure constraints to prevent audio breaking and apply selected settings
      const constraints: MediaStreamConstraints = {
        audio: {
          deviceId: selectedDeviceId !== 'default' ? { exact: selectedDeviceId } : undefined,
          // Voice mode uses processing to remove noise. Studio mode disables it for raw, uncompressed sound (prevents breaking on music/loud sounds)
          echoCancellation: audioMode === 'voice' ? true : false,
          noiseSuppression: audioMode === 'voice' ? true : false,
          // Force autoGainControl if room coverage is selected to pick up distant sounds
          autoGainControl: (audioMode === 'voice' || coverage === 'room') ? true : false,
          // Removing forced sampleRate as it can cause resampling glitches on some hardware
        }
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      
      // Setup AudioContext for advanced processing (Compressor + Visualizer)
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      audioCtxRef.current = audioCtx;
      
      const source = audioCtx.createMediaStreamSource(stream);
      analyserRef.current = audioCtx.createAnalyser();
      analyserRef.current.fftSize = 256;
      
      let streamToRecord: MediaStream = stream; // Default to raw stream to prevent Web Audio API glitches

      // Connect the audio routing graph
      if (useCompressor || coverage === 'room') {
        // Apply Gain for 3m radius coverage
        const gainNode = audioCtx.createGain();
        gainNode.gain.value = coverage === 'room' ? 2.5 : 1.0; // 2.5x multiplier for ~+8dB boost
        
        source.connect(gainNode);
        let lastNode: AudioNode = gainNode;

        if (useCompressor) {
          // Add a Dynamics Compressor to prevent audio clipping/breaking at high volumes
          const compressor = audioCtx.createDynamicsCompressor();
          compressor.threshold.value = -24; // Start compressing at -24dB
          compressor.knee.value = 30;       // Smooth transition
          compressor.ratio.value = 12;      // Strong compression for peaks
          compressor.attack.value = 0.003;  // Fast attack to catch transients
          compressor.release.value = 0.25;  // Smooth release
          
          lastNode.connect(compressor);
          lastNode = compressor;
        }
        
        // Create destination for the recorder to capture the processed audio
        const destination = audioCtx.createMediaStreamDestination();
        
        lastNode.connect(analyserRef.current);
        lastNode.connect(destination);
        
        streamToRecord = destination.stream; // Record the processed stream
      } else {
        // Direct routing for visualizer only, record raw stream directly
        source.connect(analyserRef.current);
      }
      
      drawVisualizer();

      // Configure recording quality (bitrate)
      const bps = quality === 'high' ? 320000 : quality === 'medium' ? 128000 : 64000;
      const options: MediaRecorderOptions = { audioBitsPerSecond: bps };
      
      // Prefer high-quality Opus codec if supported by the browser
      if (MediaRecorder.isTypeSupported('audio/webm;codecs=opus')) {
        options.mimeType = 'audio/webm;codecs=opus';
      } else if (MediaRecorder.isTypeSupported('audio/mp4')) {
        options.mimeType = 'audio/mp4'; // Fallback for Safari
      }

      // Record from the appropriate stream
      const mediaRecorder = new MediaRecorder(streamToRecord, options);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          audioChunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const mimeType = mediaRecorder.mimeType || 'audio/webm';
        const audioBlob = new Blob(audioChunksRef.current, { type: mimeType });
        const url = URL.createObjectURL(audioBlob);
        
        // Create new recording entry
        const newRecording: Recording = {
          id: Date.now().toString(),
          url,
          name: `Recording ${recordings.length + 1}`,
          date: Date.now(),
          duration: recordingTime,
          quality: quality.charAt(0).toUpperCase() + quality.slice(1)
        };
        
        setRecordings(prev => [newRecording, ...prev]);
        
        // Stop all tracks on the original hardware stream
        stream.getTracks().forEach(track => track.stop());
        if (animationRef.current) cancelAnimationFrame(animationRef.current);
        if (audioCtxRef.current) audioCtxRef.current.close();
      };

      // Start recording without timeslice to prevent chunking gaps/stutters
      mediaRecorder.start(); 
      setIsRecording(true);
      setRecordingTime(0);
      setShowSettings(false); // Hide settings while recording
      
      // Stop playback if playing
      if (isPlaying && audioRef.current) {
        audioRef.current.pause();
        setIsPlaying(false);
      }
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("Could not access microphone. Please ensure it is connected and permissions are granted.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const togglePlayback = (recording: Recording) => {
    if (activeRecordingId !== recording.id) {
      setActiveRecordingId(recording.id);
      setIsPlaying(true);
      if (audioRef.current) {
        audioRef.current.src = recording.url;
        audioRef.current.play();
      }
    } else {
      if (isPlaying) {
        audioRef.current?.pause();
      } else {
        audioRef.current?.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const deleteRecording = (id: string) => {
    if (activeRecordingId === id) {
      audioRef.current?.pause();
      setIsPlaying(false);
      setActiveRecordingId(null);
    }
    setRecordings(prev => prev.filter(r => r.id !== id));
  };

  const drawVisualizer = () => {
    if (!canvasRef.current || !analyserRef.current) return;
    
    const canvas = canvasRef.current;
    const canvasCtx = canvas.getContext('2d');
    if (!canvasCtx) return;

    const bufferLength = analyserRef.current.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      animationRef.current = requestAnimationFrame(draw);
      analyserRef.current!.getByteFrequencyData(dataArray);

      canvasCtx.fillStyle = 'rgba(0, 0, 0, 0.2)';
      canvasCtx.fillRect(0, 0, canvas.width, canvas.height);

      const barWidth = (canvas.width / bufferLength) * 2.5;
      let barHeight;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        barHeight = dataArray[i] / 2;
        
        // Gradient color based on height
        const r = barHeight + (25 * (i/bufferLength));
        const g = 100;
        const b = 250;

        canvasCtx.fillStyle = `rgb(${r},${g},${b})`;
        canvasCtx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);

        x += barWidth + 1;
      }
    };

    draw();
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return "0:00";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col h-full pb-20 md:pb-6 p-4 overflow-y-auto relative">
      <div className="flex items-center justify-center mb-8 relative">
        <h1 className="text-3xl font-bold text-center">Record</h1>
        <button 
          onClick={() => setShowSettings(!showSettings)}
          className={`absolute right-0 p-2 rounded-full transition-colors ${showSettings ? 'bg-blue-500 text-white' : 'bg-black/10 hover:bg-black/20'}`}
          title="Audio Settings"
        >
          <Settings2 size={24} />
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-8 max-w-5xl mx-auto w-full">
        
        {/* Left Column: Recording Interface */}
        <div className="flex-1 flex flex-col items-center">
          
          {/* Settings Panel */}
          {showSettings && !isRecording && (
            <div className="w-full bg-black/10 border border-gray-500/20 rounded-3xl p-6 mb-6 animate-in fade-in slide-in-from-top-4">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Sliders size={18} className="text-blue-500" /> Audio Configuration
              </h3>
              
              <div className="space-y-4">
                {/* Device Selection */}
                <div>
                  <label className="block text-sm font-medium opacity-70 mb-1 flex items-center gap-2">
                    <Mic size={14} /> Microphone Source
                  </label>
                  <div className="relative">
                    <select 
                      value={selectedDeviceId}
                      onChange={(e) => setSelectedDeviceId(e.target.value)}
                      className="w-full p-3 pl-10 rounded-xl bg-black/20 border border-gray-500/30 appearance-none outline-none focus:border-blue-500 transition-colors"
                    >
                      {audioDevices.length === 0 && <option value="default">Default Microphone</option>}
                      {audioDevices.map(device => (
                        <option key={device.deviceId} value={device.deviceId}>
                          {device.label || `Microphone ${device.deviceId.slice(0, 5)}...`}
                        </option>
                      ))}
                    </select>
                    <Bluetooth size={16} className="absolute left-3 top-3.5 opacity-50" />
                  </div>
                  <p className="text-xs opacity-50 mt-1">Connect Bluetooth or Wireless mics to see them here.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Quality Selection */}
                  <div>
                    <label className="block text-sm font-medium opacity-70 mb-1">Recording Quality</label>
                    <select 
                      value={quality}
                      onChange={(e) => setQuality(e.target.value as any)}
                      className="w-full p-3 rounded-xl bg-black/20 border border-gray-500/30 appearance-none outline-none focus:border-blue-500 transition-colors"
                    >
                      <option value="high">High (320kbps)</option>
                      <option value="medium">Medium (128kbps)</option>
                      <option value="low">Low (64kbps)</option>
                    </select>
                  </div>

                  {/* Mode Selection */}
                  <div>
                    <label className="block text-sm font-medium opacity-70 mb-1">Audio Mode</label>
                    <select 
                      value={audioMode}
                      onChange={(e) => setAudioMode(e.target.value as any)}
                      className="w-full p-3 rounded-xl bg-black/20 border border-gray-500/30 appearance-none outline-none focus:border-blue-500 transition-colors"
                    >
                      <option value="voice">Voice (Noise Reduction)</option>
                      <option value="studio">Studio (Raw/Music)</option>
                    </select>
                  </div>

                  {/* Coverage Selection */}
                  <div>
                    <label className="block text-sm font-medium opacity-70 mb-1">Coverage Distance</label>
                    <select 
                      value={coverage}
                      onChange={(e) => setCoverage(e.target.value as any)}
                      className="w-full p-3 rounded-xl bg-black/20 border border-gray-500/30 appearance-none outline-none focus:border-blue-500 transition-colors"
                    >
                      <option value="standard">Standard (Close-up)</option>
                      <option value="room">Room (3m Radius)</option>
                    </select>
                  </div>
                </div>
                
                {coverage === 'room' && (
                  <div className="bg-purple-500/10 border border-purple-500/20 p-3 rounded-xl flex items-start gap-3 mt-2">
                    <Radio size={18} className="text-purple-500 shrink-0 mt-0.5" />
                    <p className="text-xs opacity-80">
                      <strong>3m Radius Boost Active:</strong> Microphone sensitivity is artificially boosted by 2.5x (+8dB) and Auto Gain Control is forced on to capture distant sounds.
                    </p>
                  </div>
                )}
                
                {audioMode === 'studio' && (
                  <div className="bg-blue-500/10 border border-blue-500/20 p-3 rounded-xl flex items-start gap-3 mt-2">
                    <Radio size={18} className="text-blue-500 shrink-0 mt-0.5" />
                    <p className="text-xs opacity-80">
                      <strong>Studio Mode active:</strong> Noise suppression and echo cancellation are disabled to prevent audio breaking during loud music or singing. Use headphones to prevent feedback.
                    </p>
                  </div>
                )}

                <div className="mt-2">
                  <label className="flex items-center gap-3 p-3 rounded-xl bg-black/20 border border-gray-500/30 cursor-pointer hover:bg-black/30 transition-colors">
                    <input 
                      type="checkbox" 
                      checked={useCompressor}
                      onChange={(e) => setUseCompressor(e.target.checked)}
                      className="w-5 h-5 rounded border-gray-500 text-blue-500 focus:ring-blue-500 bg-black/50"
                    />
                    <div className="flex-1">
                      <span className="block text-sm font-medium">Anti-Clipping Compressor</span>
                      <span className="block text-xs opacity-70 mt-0.5">Prevents distortion on loud sounds, but may reduce overall audio fidelity. Turn off for purest quality.</span>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Visualizer Canvas */}
          <div className="w-full aspect-video bg-black/20 rounded-3xl overflow-hidden mb-8 relative border border-gray-500/20 shadow-inner">
            <canvas 
              ref={canvasRef} 
              width={400} 
              height={200} 
              className="w-full h-full object-cover"
            />
            {!isRecording && (
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-50">
                <Mic size={48} className="mb-2" />
                <span className="text-sm font-medium uppercase tracking-widest">Ready to Record</span>
              </div>
            )}
            {isRecording && (
              <div className="absolute top-4 right-4 flex items-center gap-2 bg-red-500/20 text-red-500 px-3 py-1 rounded-full border border-red-500/30 backdrop-blur-md">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                <span className="text-xs font-bold tracking-wider uppercase">Live</span>
              </div>
            )}
          </div>

          {/* Recording Controls */}
          <div className="flex flex-col items-center">
            <div className="text-5xl font-mono font-bold mb-8 tracking-tighter drop-shadow-md">
              {formatTime(recordingTime)}
            </div>
            
            {!isRecording ? (
              <button 
                onClick={startRecording}
                className="w-24 h-24 bg-red-500 text-white rounded-full shadow-lg shadow-red-500/30 hover:scale-105 transition-transform flex items-center justify-center group"
              >
                <Mic size={40} className="group-hover:scale-110 transition-transform" />
              </button>
            ) : (
              <button 
                onClick={stopRecording}
                className="w-24 h-24 bg-gray-900 text-red-500 border-4 border-red-500 rounded-full shadow-lg shadow-red-500/30 hover:scale-105 transition-transform flex items-center justify-center animate-pulse"
              >
                <Square size={32} fill="currentColor" />
              </button>
            )}
            <p className="mt-6 text-sm font-medium opacity-50 uppercase tracking-widest">
              {isRecording ? 'Tap to Stop' : 'Tap to Record'}
            </p>
          </div>
        </div>

        {/* Right Column: Saved Recordings */}
        <div className="flex-1 flex flex-col">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <ListMusic size={20} className="text-blue-500" /> Saved Recordings
          </h2>
          
          <div className="flex-1 bg-black/5 rounded-3xl border border-gray-500/20 p-4 overflow-y-auto min-h-[300px]">
            {recordings.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center opacity-50 text-center p-8">
                <Mic size={48} className="mb-4 opacity-50" />
                <p className="text-lg font-medium">No recordings yet</p>
                <p className="text-sm mt-2">Your saved audio will appear here.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {recordings.map((recording) => {
                  const isActive = activeRecordingId === recording.id;
                  return (
                    <div 
                      key={recording.id} 
                      className={`p-4 rounded-2xl border transition-all ${
                        isActive ? 'bg-blue-600/10 border-blue-500/30' : 'bg-black/5 border-gray-500/20 hover:bg-black/10'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-bold text-lg">{recording.name}</h3>
                          <div className="flex items-center gap-2 text-xs opacity-60 mt-1">
                            <span>{new Date(recording.date).toLocaleString()}</span>
                            <span>•</span>
                            <span>{formatTime(recording.duration)}</span>
                            <span>•</span>
                            <span className="bg-black/20 px-1.5 py-0.5 rounded text-[10px] uppercase tracking-wider">{recording.quality}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => togglePlayback(recording)}
                            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                              isActive && isPlaying ? 'bg-blue-600 text-white shadow-md' : 'bg-black/10 hover:bg-blue-600/20 hover:text-blue-500'
                            }`}
                          >
                            {isActive && isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
                          </button>
                        </div>
                      </div>
                      
                      {isActive && (
                        <div className="mt-4 pt-4 border-t border-gray-500/20">
                          <div className="flex items-center justify-between mb-2 font-mono text-xs opacity-70">
                            <span>{formatTime(playbackTime)}</span>
                            <span>{formatTime(recording.duration)}</span>
                          </div>
                          
                          <div className="w-full h-2 bg-black/20 rounded-full mb-4 overflow-hidden relative">
                            <div 
                              className="absolute top-0 left-0 h-full bg-blue-500 transition-all duration-100"
                              style={{ width: `${(playbackTime / recording.duration) * 100}%` }}
                            />
                            <input 
                              type="range" 
                              min="0" 
                              max={recording.duration || 100} 
                              value={playbackTime}
                              onChange={(e) => {
                                if (audioRef.current) {
                                  audioRef.current.currentTime = Number(e.target.value);
                                  setPlaybackTime(Number(e.target.value));
                                }
                              }}
                              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            />
                          </div>
                          
                          <div className="flex justify-end gap-2">
                            <a 
                              href={recording.url} 
                              download={`${recording.name.replace(/\s+/g, '-').toLowerCase()}.webm`}
                              className="p-2 text-blue-500 hover:bg-blue-500/10 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium"
                            >
                              <Download size={16} /> Download
                            </a>
                            <button 
                              onClick={() => deleteRecording(recording.id)}
                              className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium"
                            >
                              <Trash2 size={16} /> Delete
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Hidden Audio Element */}
      <audio ref={audioRef} className="hidden" />
    </div>
  );
};
