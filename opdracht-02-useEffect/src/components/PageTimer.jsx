import { useState, useEffect } from 'react';

const PageTimer = () => {
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setSeconds(prevSeconds => prevSeconds + 1);
        }, 1000);
        return () => clearInterval(intervalId);
    }, []);

    useEffect(() => {
        document.title = `Je bent er al ${seconds} seconden!`;
    
}, [seconds]);

 return (  
    <div>
        <p>Je bent er al {seconds} seconden!</p>
    </div>
 );
};

export default PageTimer;