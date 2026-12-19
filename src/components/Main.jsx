import { useState } from 'react';
import { FaRegCalendarPlus } from 'react-icons/fa';
import AddForm from './addForm.jsx';


function Main() {
    const [modalOpen, setModalOpen] = useState(false);

    return (
        <div>
            {modalOpen && <AddForm open={setModalOpen} />}
            <button
                onClick={() => setModalOpen(true)}
                aria-label="Add event"
                className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-[#477b58] px-5 py-4 font-semibold text-white shadow-xl shadow-[#355743]/25 transition duration-300 hover:-translate-y-1 hover:bg-[#3c6b4c] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#9fbea4]/60"
            >
                <FaRegCalendarPlus aria-hidden="true" className="text-xl" />
                <span>Add Event</span>
            </button>
        </div>
    );
}

export default Main;
