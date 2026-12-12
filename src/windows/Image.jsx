import WindowWrapper from '#hoc/WindowWrapper';
import { WindowControls } from '#components';
import React from 'react'
import useWindowStore from '#store/window';



const Image = () => {
    const {windows} = useWindowStore();
    const data = windows.imgfile?.data;

    if(!data) return null;

    const { name, imageUrl, windowSize } = data;
    const isCompact = windowSize === "compact";

  return (
    <>
    <div id='window-header'>
        <WindowControls target="imgfile" />
        <h2>{name}</h2>
    </div>
    
    <div className='preview'>
        {imageUrl ? (
            <div className={isCompact ? 'w-fit' : 'w-full'}>
                <img
                src={imageUrl}
                style={data.cropTop ? { clipPath: `inset(${data.cropTop} 0 0)` } : undefined}
                alt={name}
                className={isCompact ? 'w-auto max-h-[72vh] object-contain rounded' : 'w-full h-auto object-contain rounded'}
                    />
                </div>
        ): null}
    </div>  
    </>
);
};


const ImageWrapper = WindowWrapper(Image, "imgfile")
export default ImageWrapper;
