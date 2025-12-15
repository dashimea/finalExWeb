import { useState } from 'react';
import './ContactForm.css';

const ContactForm = ({onAdd}) => {
  const [name, setName] = useState('');
  const [phnum, setPhNum] = useState('');
  const [email, setEmail] = useState('');

  const submitForm = () => {
    if (
        name.trim() === '' 
    || phnum.trim() === '' 
    || email.trim() === '') 
    {return;}
    onAdd(name, phnum, email);
    setName('');setPhNum('');setEmail('');
  };

  return (
    <div className="contact-form">
      <input
        className="contact-form__input" type="text"
        placeholder="name" value={name}
        onChange={
            (e) => setName(e.target.value)
            }/>
      <input
        className="contact-form__input" type="text"
        placeholder="phone" value={phnum}
        onChange={
            (e) => setPhNum(e.target.value)
            }/>
      <input className="contact-form__input" type="email"
        placeholder="email"
        value={email}
        onChange={
            (e) => setEmail(e.target.value)
            }/>
      <button 
        className="contact-form__button" 
        onClick={submitForm}> Add Contact </button>
    </div>
  );
};
export default ContactForm;





