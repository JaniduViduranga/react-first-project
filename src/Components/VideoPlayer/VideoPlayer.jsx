import React, { useRef } from 'react'
import './VideoPlayer.css'
import video from '../../assets/video_1.mp4'

const VideoPlayer = ({playState, setPlayState}) => {

  const plyer=useRef(null)

  const closePlayer = (e)=>{
    if(e.target===plyer.current){
      setPlayState(false);
    }
  }

  return (
    <div className={`video-player ${playState?'':'hide'}`} ref={plyer} onClick={closePlayer}>
      <video src={video} autoPlay muted controls></video>
    </div>
  )
}

export default VideoPlayer
