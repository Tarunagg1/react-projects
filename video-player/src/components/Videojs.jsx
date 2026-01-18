import React, { useEffect, useRef } from 'react'
import videojs from "video.js";
import "video.js/dist/video-js.css";

import "videojs-contrib-quality-levels";
import "videojs-http-source-selector";

function Videojs({ options, onReady }) {
    // console.log(options, onReady);

    const playerRef = useRef(null);
    const videoRef = useRef(null);

    useEffect(() => {
        if (!videoRef.current) return;

        if (!playerRef.current) {
            const videoElement = document.createElement("video-js");
            videoElement.classList.add('vjs-big-play-centered', "video-js");

            videoRef.current.appendChild(videoElement);

            const player = playerRef.current = videojs(videoElement, options, () => {
                videojs.log('player is ready');
                onReady && onReady(player);
            });

            console.log(player);

            player.ready(() => {
                if (typeof player.httpSourceSelector === "function") {
                    player.httpSourceSelector({ default: "auto" });
                }
            });

            playerRef.current = player;
        } else {
            const player = playerRef.current;

            player.autoplay(options.autoplay);
            player.src(options.sources);
        }
    }, [options, onReady])


    // Dispose the Video.js player when the functional component unmounts
    React.useEffect(() => {
        const player = playerRef.current;

        return () => {
            if (player && !player.isDisposed()) {
                player.dispose();
                playerRef.current = null;
            }
        };
    }, [playerRef]);


    return (
        <div data-vjs-player>
            <div ref={videoRef} />
        </div>
    )
}

export default Videojs