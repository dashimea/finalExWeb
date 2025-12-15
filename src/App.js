import { useState} from 'react';
import { useEffect } from 'react';
import ContactForm from './components/ContactForm/ContactForm';
import ContactList from './components/ContactList/ContactList';
import './App.css';

function App() {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    console.log('The contact list hase been updated:', contacts);
    }, 
  [contacts]
);

  const addContact = (name, phnum, email) => {
    const newId = Date.now();
    const newCont = {
      id: newId,
      name: name,
      phnum: phnum,
      email: email
    };
    setContacts(contacts.concat(newCont));
  };

  const delContact = (id) => {
    setContacts(contacts.filter(
      (c) => c.id !== id
    ));
  };

  return (
    <div className="app">
      <div className="app__container">
        <h1 className="app__title">Contact Manager</h1>
        <ContactForm onAdd={addContact}/>
        <ContactList 
          items={contacts} 
          onDelete={delContact} />
      </div>
    </div>
  );
}
export default App;