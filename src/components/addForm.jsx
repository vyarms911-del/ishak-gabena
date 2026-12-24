import { useContext, useState } from 'react';
import { FaWindowClose } from 'react-icons/fa';
import { ContextStorage } from '../store/ContextStore';

function AddForm({ open }) {
    const { addEvent } = useContext(ContextStorage);
    const [title, setTitle] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [color, setColor] = useState('#000000');
    const correct = title.trim().length > 0 && date.length > 0 && time.length > 0;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (correct) {
            addEvent({ title, date, time, color });
            open(false);
        }
    };

    return (
        <div
            onClick={(e) => e.target === e.currentTarget && open(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#25372d]/35 p-4 backdrop-blur-sm"
            role="presentation"
        >
            <section
                role="dialog"
                aria-modal="true"
                aria-labelledby="add-event-title"
                className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-[#e7ebe3] bg-white p-6 text-[#26392e] shadow-[0_30px_90px_-35px_rgba(43,70,50,0.45)] sm:p-8"
            >
                <div className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-[#dcebdd] blur-3xl" />
                <div className="relative">
                    <div className="mb-7 flex items-start justify-between gap-4">
                        <div>
                            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#71917a]">
                                Event planner
                            </p>
                            <h1 id="add-event-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">
                                Add new event
                            </h1>
                            <p className="mt-2 text-sm text-[#849087]">
                                Choose a name, date, time and color.
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => open(false)}
                            aria-label="Close"
                            className="rounded-full border border-[#e7ebe3] bg-white p-2.5 text-[#829087] transition hover:border-[#cbdacb] hover:bg-[#f4f7f2] hover:text-[#355743]"
                        >
                            <FaWindowClose aria-hidden="true" />
                        </button>
                    </div>
                    <form onSubmit={handleSubmit} className="relative space-y-5">
                        <div className="space-y-2">
                            <label htmlFor="title" className="block text-sm font-medium text-[#526258]">
                                Event name
                            </label>
                            <input
                                className="block w-full rounded-xl border border-[#e4e9e1] bg-[#f8faf7] px-4 py-3 text-[#26392e] outline-none transition placeholder:text-[#a0aaa2] focus:border-[#8eae93] focus:ring-4 focus:ring-[#8eae93]/15"
                                type="text"
                                id="title"
                                name="title"
                                placeholder="e.g. Team meeting"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                            />
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <label htmlFor="date" className="block text-sm font-medium text-[#526258]">
                                    Date
                                </label>
                                <input
                                    className="block w-full rounded-xl border border-[#e4e9e1] bg-[#f8faf7] px-4 py-3 text-[#26392e] outline-none transition focus:border-[#8eae93] focus:ring-4 focus:ring-[#8eae93]/15"
                                    type="date"
                                    id="date"
                                    name="date"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="time" className="block text-sm font-medium text-[#526258]">
                                    Time
                                </label>
                                <input
                                    className="block w-full rounded-xl border border-[#e4e9e1] bg-[#f8faf7] px-4 py-3 text-[#26392e] outline-none transition focus:border-[#8eae93] focus:ring-4 focus:ring-[#8eae93]/15"
                                    type="time"
                                    id="time"
                                    name="time"
                                    value={time}
                                    onChange={(e) => setTime(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="flex items-center justify-between rounded-xl border border-[#e4e9e1] bg-[#f8faf7] px-4 py-3">
                            <label htmlFor="color" className="text-sm font-medium text-[#526258]">
                                Event color
                            </label>
                            <input
                                className="h-9 w-12 cursor-pointer rounded-lg border-0 bg-transparent p-0"
                                type="color"
                                id="color"
                                name="color"
                                value={color}
                                onChange={(e) => setColor(e.target.value)}
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={!correct}
                            className="w-full rounded-xl bg-[#477b58] px-4 py-3 font-semibold text-white shadow-md shadow-[#477b58]/20 transition hover:-translate-y-0.5 hover:bg-[#3c6b4c] disabled:cursor-not-allowed disabled:opacity-50"
                            onCilck={handleSubmit}
                        >
                            Add Event
                        </button>
                    </form>
                </div>
            </section>
        </div>
    );
}

export default AddForm;