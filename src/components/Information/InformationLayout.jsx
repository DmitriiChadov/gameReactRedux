import React from 'react';
import PropTypes from 'prop-types';
import './InformationLayout.css';

const InformationLayout = ({ status, currentPlayer }) => {
    let className = 'information';
    let key = 'default';

    if (status.startsWith('Победа')) {
        className += ` status-win ${currentPlayer} status-animation`;
        key = 'win';
    } else if (status === 'Ничья') {
        className += ' status-draw status-animation';
        key = 'draw';
    }

    return (
        <div key={key} className={className}>
            {status}
        </div>
    );
};

InformationLayout.propTypes = {
    status: PropTypes.string.isRequired,
    currentPlayer: PropTypes.string.isRequired,
};

export default InformationLayout;
