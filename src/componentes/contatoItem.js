import React from 'react';
import { useDispatch } from 'react-redux';
import { removeContact } from '../store/contatoSlice';
import { Card, Button } from '../styles';

const ContactItem = ({ contact, setEdit }) => {
  const dispatch = useDispatch();

  return (
    <Card>
      <p><strong>Nome:</strong> {contact.nome}</p>
      <p><strong>Email:</strong> {contact.email}</p>
      <p><strong>Telefone:</strong> {contact.telefone}</p>

      <Button onClick={() => setEdit(contact)}>Editar</Button>
      <Button onClick={() => dispatch(removeContact(contact.id))}>
        Remover
      </Button>
    </Card>
  );
};

export default ContactItem;
