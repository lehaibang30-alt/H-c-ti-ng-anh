import React, { useState } from 'react';
import { appData } from '../data';

const YouTubePlayer: React.FC<{ videoId: string }> = ({ videoId }) => {
    if (!videoId) return null;
    return (
        <div className="aspect-video w-full rounded-xl overflow-hidden shadow-lg">
            <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1&controls=1&modestbranding=1&rel=0`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
            ></iframe>
        </div>
    );
};

const MusicPage: React.FC = () => {
  const [currentSongIndex, setCurrentSongIndex] = useState<number | null>(null);

  const { playlist } = appData;
  const currentSong = currentSongIndex !== null ? playlist[currentSongIndex] : null;

  const selectSong = (index: number) => {
    setCurrentSongIndex(index);
  };

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold text-[#E91E63] mb-4">Study Music</h2>
      <p className="text-gray-500 mb-6">Relax and focus with some background music videos.</p>

      <div className="p-4 bg-[#EBECF0] rounded-2xl shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff]">
        {currentSong ? (
          <YouTubePlayer videoId={currentSong.youtubeVideoId} />
        ) : (
          <div className="aspect-video w-full rounded-xl bg-gray-800 flex flex-col items-center justify-center text-white">
            <i className="fab fa-youtube text-6xl text-red-500"></i>
            <p className="mt-4 font-semibold">Select a song to play</p>
          </div>
        )}
        <div className="text-center mt-4">
          <h3 className="text-xl font-bold text-gray-800">{currentSong?.title || 'No Song Selected'}</h3>
          <p className="text-gray-500">{currentSong?.artist || '...'}</p>
        </div>
      </div>

      {currentSong && (
        <div className="mt-6 p-4 bg-white rounded-xl shadow-inner max-h-40 overflow-y-auto">
          <h4 className="font-bold text-gray-700 mb-2">Lyrics / Description</h4>
          <p className="text-gray-600 whitespace-pre-line text-sm">{currentSong.lyrics}</p>
        </div>
      )}

      <div className="mt-6">
        <h3 className="font-bold text-lg text-gray-700 mb-2">Playlist</h3>
        <div className="space-y-2">
            {playlist.map((song, index) => (
                <button
                    key={index}
                    onClick={() => selectSong(index)}
                    className={`w-full text-left p-3 rounded-lg transition-all duration-200 flex items-center justify-between ${currentSongIndex === index ? 'bg-pink-100 shadow-inner' : 'bg-white hover:bg-gray-50'}`}
                >
                    <div>
                        <p className={`font-semibold ${currentSongIndex === index ? 'text-pink-800' : 'text-gray-800'}`}>{song.title}</p>
                        <p className={`text-sm ${currentSongIndex === index ? 'text-pink-600' : 'text-gray-500'}`}>{song.artist}</p>
                    </div>
                    {currentSongIndex === index && (
                        <i className="fas fa-play-circle text-pink-600 animate-pulse"></i>
                    )}
                </button>
            ))}
        </div>
      </div>
    </div>
  );
};

export default MusicPage;
