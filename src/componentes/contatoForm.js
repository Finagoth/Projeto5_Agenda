import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addContact, updateContact } from '../store/contatoSlice';
import { Input, Button } from '../styles';

const ContactForm = ({ contactToEdit, clearEdit }) => {
  const dispatch = useDispatch();
  const [form, setForm] = useState({
    nome: '',
    email: '',
    telefone: '',
  });

  useEffect(() => {
    if (contactToEdit) {
      setForm(contactToEdit);
    }
  }, [contactToEdit]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();

    if (contactToEdit) {
      dispatch(updateContact({ id: contactToEdit.id, updatedData: form }));
      clearEdit();
    } else {
      dispatch(addContact(form));
    }

    setForm({ nome: '', email: '', telefone: '' });
  };

  return (
    <form onSubmit={handleSubmit}>
      <Input name="nome" placeholder="Nome completo" value={form.nome} onChange={handleChange} required />
      <Input name="email" placeholder="E-mail" value={form.email} onChange={handleChange} required />
      <Input name="telefone" placeholder="Telefone" value={form.telefone} onChange={handleChange} required />
      <Button type="submit">
        {contactToEdit ? 'Atualizar' : 'Adicionar'}
      </Button>
    </form>
  );
};

export default ContactForm;
