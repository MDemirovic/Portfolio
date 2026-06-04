import React from 'react';
import clsx from 'clsx';
import { locations } from "#constants";
import { useGSAP } from '@gsap/react';
import { Draggable } from 'gsap/Draggable';
import useWindowStore from '#store/window';
import useLocationStore from '#store/location';

const projects = locations.work?.children ?? [];
const toTestId = (value) =>
  String(value).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const Home = () => {
    const {setActiveLocation} = useLocationStore();
    const { openWindow } = useWindowStore();
    const handleOpenProjectFinder = (project) => {
        setActiveLocation(project);
        openWindow("finder");
    };

    useGSAP( () => {
        Draggable.create(".folder");
    },[]);

  return (
    <section id='home'>
        <ul>
            {projects.map((project) => (
                <li 
                key={project.id} 
                className={clsx("group folder", project.windowPosition)} 
                data-testid={`desktop-folder-${toTestId(project.name)}`}
                onClick={()=> handleOpenProjectFinder(project)}
                >
                    
                <img src='/images/folder.png' alt={project.name} />
                <p>{project.name}</p>
                </li>
            ))};
        </ul>
        </section>
  );
};

export default Home
