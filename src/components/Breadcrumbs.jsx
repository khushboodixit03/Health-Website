import React from 'react';

const Breadcrumbs = ({ paths }) => {
    return (
        <div className="breadcrumbs">
            {paths.map((path, index) => (
                <span key={index}>
                    <a href="#">{path}</a>
                    {index < paths.length - 1 && <span className="meta-divider">&gt;</span>}
                </span>
            ))}
        </div>
    );
};

export default Breadcrumbs;
