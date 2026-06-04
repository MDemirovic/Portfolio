import { WindowControls } from '#components';
import WindowWrapper from '#hoc/WindowWrapper.jsx';
import useLocationStore from '#store/location';
import { locations } from '#constants';
import { Search } from 'lucide-react';
import React from 'react'
import clsx from 'clsx';
import useWindowStore from '#store/window';

const toTestId = (value) =>
    String(value).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const Finder = () => {
    const {openWindow} = useWindowStore();
    const {activeLocation, setActiveLocation } = useLocationStore();
  

    const openItem = (item) => {
        if(item.fileType ==="pdf") return openWindow("resume");
        if(item.kind === "folder") return setActiveLocation(item);
        if(["fig", "url"].includes(item.fileType) && item.href) return window.open (item.href, "_blank");
  
        openWindow(`${item.fileType}${item.kind}`,item);
    };

    const renderList = (items) => items.map((item) => (
     
                        <li key={item.id} onClick={ () => 
                            setActiveLocation(item) }
                            className={clsx(item.id === activeLocation.id ? "active" : "not-active")}
                            data-testid={`finder-sidebar-${toTestId(item.name)}`}
                            >
                            <img src={item.icon} className="w-4" alt={item.name} />
                            <p className='text-sm font-medium truncate' >{item.name}</p> 
                        </li>
                    ));
    

    return( 
    <>
    
    <div id='window-header' >
    <WindowControls target="finder" />
    <Search className="icon" />
    </div>

    <div className='bg-white flex h-full' >
    
        <div className='sidebar'>
            <div>
                <h3>Favorites</h3>
                <ul>
                    {renderList(Object.values(locations))}
                </ul>
            </div>

         

                    <div>
                        <h3>My projects</h3>
                        <ul>
                    { renderList (locations.work.children) }
                </ul>
                    </div>

        </div>

        <ul className={clsx('content', activeLocation?.type === "work" && "project-folder-grid")}>
        {activeLocation?.children.map((item) => (
            <li key={item.id} 
                className={activeLocation?.type === "work" ? "" : item.position}
                data-testid={`finder-item-${toTestId(item.name)}`}
                onClick={()=> openItem(item)}
            >
      
                <img src={item.icon} alt={item.name} /> 
                <p>
                    {item.name}
                </p>
            </li>
        ))}
        </ul>


    </div>
   
    </>
    );
};

const FinderWindow = WindowWrapper(Finder, "finder");
export default FinderWindow;
