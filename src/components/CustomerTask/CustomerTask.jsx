import React from 'react';

const CustomerTask = ({ taskTickets = [],resolvedTickets = [], handleCompleteTicket }) => {
  return (
    <div className="w-1/4 bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Task Status</h2>
      {taskTickets.length === 0 && (
        <p className="text-sm text-gray-500 mb-4">Select a ticket to add to Task Status</p>
      )}
      <div className="space-y-4">
        {taskTickets.map((ticket) => (
          <div key={ticket.id} className="bg-gray-50 p-3 rounded-md shadow-sm flex flex-col justify-between">
            <span className=" font-medium">{ticket.title}</span>
            <button
              className="bg-[#02a53b] w-full mt-4 text-white px-2 py-2 rounded text-xl"
              onClick={() => handleCompleteTicket(ticket.id)}
            >
              Complete
            </button>
          </div>
        ))}
      </div>

     {/* Resolved Task */}
     <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">Resolved Task</h2>
      {resolvedTickets.length === 0 ? (
        <p className="text-sm text-gray-500 mb-4">No resolved tasks yet.</p>
      ) : (
        <div className="space-y-2">
          {resolvedTickets.map((ticket) => (
            <div
              key={ticket.id}
              className="bg-[#e0e7ff] p-3 rounded-md shadow-sm text-[#001931] font-medium"
            >
              {ticket.title}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomerTask;