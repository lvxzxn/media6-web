import { MapPin } from "lucide-react";

const LastEvents = ({ events }) => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 border-t-4 border-black">
            {events.map((event, idx) => (
                <div
                    key={event.id}
                    className="border-b-4 border-black md:border-r-4 p-8 hover:bg-black hover:text-white transition-colors duration-300 group cursor-pointer relative overflow-hidden"
                >
                    <div className="font-rock text-8xl font-bold opacity-10 absolute top-4 right-4 group-hover:opacity-20 transition-opacity group-hover:text-red-600">
                        {new Date(event.date).getDate()}
                    </div>
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="bg-black text-white group-hover:bg-red-600 group-hover:text-white px-3 py-1 font-mono text-sm uppercase transition-colors font-bold">
                                {new Date(event.date).toLocaleDateString("pt-BR", {
                                    month: "short",
                                })}
                            </span>
                            <span className="font-mono text-lg uppercase font-bold">
                                {new Date(event.date).getFullYear()}
                            </span>
                        </div>
                        <h3 className="text-4xl font-oswald font-bold uppercase mb-2 leading-none">
                            {event.title}
                        </h3>
                        <p className="font-roboto text-lg opacity-80 mb-8 flex items-center gap-2">
                            <MapPin size={20} /> {event.location}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default LastEvents;