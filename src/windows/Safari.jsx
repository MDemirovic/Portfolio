import { WindowControls } from "#components";
import WindowWrapper from "#hoc/WindowWrapper";
import { ChevronRight, ChevronLeft, PanelLeft, Share, ShieldHalf, Search, Copy, Plus } from "lucide-react";

const riexpoImages = [
    {
        id: "riexpo-3",
        src: "/images/riexpo-3.jpg",
        alt: "VR equipment and laptops prepared for the RIExpo 2026 booth",
    },
    {
        id: "riexpo-2",
        src: "/images/riexpo-2.jpg",
        alt: "RIExpo 2026 VR headset demonstration at the Prigoda stand",
    },
];

const Safari = () => {
    return (
        <>
        <div id="window-header">
        <WindowControls target={"safari"}/>

        <PanelLeft className="ml-10 icon" />
                <div className="flex items-center gap-1 ml-5">
                <ChevronLeft className="icon"/>
                <ChevronRight className="icon"/>
                </div>

                <div className="flex-1 flex-center gap-3">
                    <ShieldHalf className="icon" />
                    <div className="search">
                        <Search className="icon" />
                        <input type="text" placeholder="Search or enter website name" className="flex-1"/>
                    </div>
                </div>
                        <div className="flex items-center gap-5">
                        <Share className="icon" />
                        <Plus className="icon" />
                        <Copy className="icon" />
                        </div>
        </div>
        
        <div className="blog riexpo" >
            <p className="eyebrow">Staff / VR support / PGZ innovation showcase</p>
            <h2>RIExpo 2026</h2>

            <div className="summary">
                <p>
                    I participated as staff and technical support at RIExpo 2026, helping Prigoda
                    and representatives from Adricom present VR innovation projects for the
                    development of Primorje-Gorski Kotar County.
                </p>
                <p>
                    My role included setting up equipment, preparing demos, maintaining the VR
                    system during presentations, and making sure the experience stayed stable for
                    visitors throughout the event.
                </p>
            </div>

            <div className="riexpo-gallery">
                {riexpoImages.map(({ id, src, alt }) => (
                    <img key={id} src={src} alt={alt} loading="lazy" />
                ))}
            </div>
        </div>
        </>
   
    );
};

const SafariWindow = WindowWrapper(Safari, 'safari')

export default SafariWindow;
