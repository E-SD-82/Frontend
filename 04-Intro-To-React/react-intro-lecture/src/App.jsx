import Home from './pages/Home'
import About from './pages/About'
import Students from './pages/Students';

function App() {
  const page = 'Students';
  const authorised = true;
  const students = [
    { id: 1, name: 'Tom', address: 'Gartenstr. 33', email: 'tom@gmail.com', phone: 900000000, isStudent: true },
    { id: 2, name: 'Prateek', address: 'Gartenstr. 443', email: 'pra@gmail.com', phone: 33330000, isStudent: true },
    { id: 3, name: 'Suji', address: 'Gartenstr. 11', email: 'suji@gmail.com', phone: 88880000, isStudent: false },
  ];
  
  return (
    <div>
      {page === 'Home' && <Home />}
      {page === 'About' && <About />}
      {page === 'Students' && authorised && <Students students={students}  />}
    </div>
  );
}

export default App;
