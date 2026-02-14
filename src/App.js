import React, { useState } from 'react';
import ContactForm from './componentes/contatoForm';
import ContactList from './componentes/contatoLista';
import { Container, Title } from './styles';

function App() {
  const [editingContact, setEditingContact] = useState(null);

  return (
    <Container>
      <Title>Lista de Contatos</Title>
      <ContactForm
        contactToEdit={editingContact}
        clearEdit={() => setEditingContact(null)}
      />
      <ContactList setEdit={setEditingContact} />
    </Container>
  );
}

export default App;
