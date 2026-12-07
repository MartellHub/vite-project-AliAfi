import './App.css';
import Card from './Components/Card';
import ItemList from './Components/ItemList';
import Navbar from './Components/Navbar';

function App() {
  return (
    <div className='bg-gray-600 h-screen overflow-hidden'>
      <div className='h-full w-full overflow-y-auto'>
        <Navbar />
        <ItemList />
        
      </div>
    </div>
  );
}

export default App;
