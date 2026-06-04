import useWindowStore from "#store/window";

export const WindowControls = ({target}) => {
   
   const { closeWindow } = useWindowStore();
    return (
        <div id="window-controls">
    
        <div
            className="close"
            role="button"
            aria-label={`Close ${target}`}
            onClick={() => closeWindow(target)}
            />
        <div className="minimize" aria-hidden="true" />
        <div className="maximize" aria-hidden="true" />
        
        </div>
    );
};

export default WindowControls;
