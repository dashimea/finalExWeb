import ContactItem from '../ContactItem/ContactItem';
import './ContactList.css';

const ContactList = ({ items, onDelete }) => {
  let content;

  if (items.length > 0) 
  {
    content = items.map((el) => 
    (
      <ContactItem
        key={el.id}
        id={el.id}
        name={el.name}
        phnum={el.phnum}
        email={el.email}
        onDelete={onDelete}/>
    ));
  } 
  else
  {
    content = <p className="contact-list__empty">The contact list is empty</p>;
  }

  return (
    <div className="contact-list"> {content} </div>
  );
};

export default ContactList;








