import React from 'react';

export const VideoVisualizer = ({ src }: { src: string }) => {
    return (
        <div className="w-full h-full relative bg-[#050505] overflow-hidden">
            <div className="absolute inset-0 bg-black/30 z-[1]" />
            <video
                className="w-full h-full object-cover opacity-90"
                src={src}
                autoPlay
                loop
                muted
                playsInline
            />
        </div>
    );
};
