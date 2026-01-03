import React, { useState } from 'react';

const Counter = ({name}) => {
    const [num, setNum] = useState(0); // start with a number

    const handleClick = () => {
        setNum(num + 1); 
    };

    return (
        <>
        <h1>{name}</h1>
            <h1>{num}</h1>
            <button onClick={handleClick}>Increment</button>
        </>
    );
};

export default Counter;
