import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronUp } from '@fortawesome/free-solid-svg-icons';

const BOTTOM_OFFSET = 150;

export default function ScrollTopButton({ label }) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        function checkPosition() {
            const scrolledToBottom =
                window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - BOTTOM_OFFSET;
            setVisible(scrolledToBottom && window.scrollY > 0);
        }

        checkPosition();
        window.addEventListener('scroll', checkPosition, { passive: true });
        window.addEventListener('resize', checkPosition);
        return () => {
            window.removeEventListener('scroll', checkPosition);
            window.removeEventListener('resize', checkPosition);
        };
    }, []);

    return (
        <button
            className={visible ? 'btn-top visible' : 'btn-top'}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label={label}
            tabIndex={visible ? 0 : -1}
        >
            <FontAwesomeIcon icon={faChevronUp} />
        </button>
    );
}
