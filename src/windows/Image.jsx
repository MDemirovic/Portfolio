import WindowWrapper from '#hoc/WindowWrapper';
import { WindowControls } from '#components';
import React from 'react'
import useWindowStore from '#store/window';



const Image = () => {
    const {windows} = useWindowStore();
    const data = windows.imgfile?.data;

    if(!data) return null;

    const { name, imageUrl} = data;

  return (
    <>
    <div id='window-header'>
        <WindowControls target="imgfile" />
        <h2>{name}</h2>
    </div>
    
    <div className='preview'>
        {imageUrl ? (
            <div className='w-full'>
                <img
                src={imageUrl}
                alt={name}
                className='w-full h-auto object-contain rounded'
                    />
                </div>
        ): null}
    </div>  
    </>
);
};


const ImageWrapper = WindowWrapper(Image, "imgfile")
export default ImageWrapper;
