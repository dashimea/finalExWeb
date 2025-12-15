import './ContactItem.css';
const ContactItem = ({ id, name, phnum,email,onDelete }) => {
    return (
        <div className="contact-item">

        <div className="contact-item__info">
            <span className="contact-item__name"> {name}</span>
            <span className="contact-item__cons"> {phnum}</span>
            <span className="contact-item__cons">{email}</span>
        </div>
        <button 
            className="contact-item__delete-btn" 
            onClick={
                () => onDelete(id)
            } type="button"> Delete
        </button>
        </div>
);};

export default ContactItem;
