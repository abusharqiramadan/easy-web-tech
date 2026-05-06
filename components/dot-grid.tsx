import React from 'react';

const DotGrid = () => {
    return (
        <div
            style={{
                position: 'absolute',
                inset: 0,
                zIndex: 0,
                opacity: 0.4,
                pointerEvents: 'none',
                backgroundImage: `radial-gradient(rgba(26, 58, 143, 0.15) 1px, transparent 1px)`,
                backgroundSize: '24px 24px',
            }}
        />
    );
};

export default DotGrid;