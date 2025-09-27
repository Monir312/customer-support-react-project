import { useEffect, useState } from 'react';
import './App.css';
import Banner from './components/Banner/Banner';
import Footer from './components/Footer/Footer';
import Navbar from './components/Navbar/Navbar';
import TicketCard from './components/TicketCard/TicketCard';
import CustomerTask from './components/CustomerTask/CustomerTask';
import { toast, ToastContainer } from 'react-toastify';
import checkIcon from './assets/5610944.png'

function App() {
  const [tickets, setTickets] = useState([]);
  const [taskTickets, setTaskTickets] = useState([]);
  const [inProgressCount, setInProgressCount] = useState(0);
  const [resolvedTickets, setResolvedTickets] = useState([]);

  // Fetch tickets
  useEffect(() => {
    fetch("/ticket-data.json")
      .then(res => res.json())
      .then(data => {
        setTickets(data);
      });
  }, []);

  // Add ticket to Task Status
  const handleAddToTask = (ticket) => {
    if (!taskTickets.find(t => t.id === ticket.id)) {
      setTaskTickets([...taskTickets, ticket]);
      setInProgressCount(prev => prev + 1);
      toast(
        <div className="flex items-center space-x-2">
          <img src={checkIcon} alt="progress" className="w-5 h-5" />
          <span>In Progress</span>
        </div>
      );
    }
  };

  const handleCompleteTicket = (ticketId) => {
    const completedTicket = taskTickets.find(t => t.id === ticketId);
    if (!completedTicket) return;
  
    toast(<div className="flex items-center space-x-2">
      <img src={checkIcon} alt="progress" className="w-5 h-5" />
      <span>Task Completed</span>
    </div>);

    setTaskTickets(prev => prev.filter(t => t.id !== ticketId));
    setInProgressCount(prev => Math.max(prev - 1, 0));
    setResolvedTickets(prev => [...prev, completedTicket]);
  };
  

  return (
    <>
      <Navbar> </Navbar >
      <Banner inProgress={inProgressCount} resolved={resolvedTickets.length}> </Banner>

      <div className="pt-20 flex bg-gray-100 p-4 min-h-screen">
        {/* Customer Tickets Section */}
        <div className="flex-1 bg-white rounded-lg shadow-md p-6 mr-4">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Customer Tickets</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {tickets.map(ticket => (
              <TicketCard
                key={ticket.id}
                ticket={ticket}
                handleAddToTask={() => handleAddToTask(ticket)}
              ></TicketCard>
            ))}
          </div>
        </div>

        {/* Customer Task Status Section */}
        <CustomerTask
          taskTickets={taskTickets}
          resolvedTickets={resolvedTickets}
          handleCompleteTicket={handleCompleteTicket}
        ></CustomerTask>
      </div>

      <Footer> </Footer>
      <ToastContainer />
    </>
  );
}

export default App;
