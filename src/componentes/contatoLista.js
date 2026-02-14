import React from 'react';
import { useSelector } from 'react-redux';
import ContactItem from './contatoItem';

const ContactList = ({ setEdit }) => {
  const contacts = useSelector(state => state.contacts);

  return (
    <>
      {contacts.map(contact => (
        <ContactItem
          key={contact.id}
          contact={contact}
          setEdit={setEdit}
        />
      ))}
    </>
  );
};

export default ContactList;
