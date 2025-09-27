import React from 'react';


const TicketCard = ({ ticket, handleAddToTask }) => {
  return (
    <div onClick={handleAddToTask} className="bg-white rounded-lg shadow-sm p-4 border border-gray-200 cursor-pointer hover:shadow-md">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-md font-semibold text-gray-800">{ticket.title}</h3>
        <div className={`flex items-center text-xs font-medium px-2 py-1 rounded-full ${ticket.status === 'Open' ? 'bg-green-100 text-green-700' :
            ticket.status === 'Resolved' ? 'bg-blue-100 text-blue-700' :
              'bg-gray-100 text-gray-700'
          }`}>
          <div className={`w-3 h-3 rounded-full mr-1 ${ticket.status === 'Open' ? 'bg-green-500' :
              ticket.status === 'Resolved' ? 'bg-blue-500' :
                'bg-gray-500'
            }`}></div>
          <span>{ticket.status}</span>
        </div>
      </div>

      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{ticket.description}</p>

      <div className="flex justify-between items-center text-xs text-gray-500">
        <span className="font-semibold text-red-500">
          <span className="text-[#627382] mr-4">#{ticket.id}</span>
          {ticket.priority.toUpperCase()} PRIORITY
        </span>
        <div className="flex items-center">
          <span className="mr-2">{ticket.customer}</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>{ticket.createdAt}</span>
        </div>
      </div>
    </div>
  );
};

export default TicketCard;