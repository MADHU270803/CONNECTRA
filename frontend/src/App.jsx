import  {useState} from "react";
import React from 'react'
import ContactForm from './components/contactForm'
import ContactList from './components/contactList'

export default function App(){
      const[contacts,setContacts]=useState([]);

  return(
    <div className="p-8 max-w-[1440px] mx-auto grid grid-cols-3 gap-[70px]">
    <div className="col-span-1 space-y-4">
      <h1 className="text-[28px] font-extrabold mb-10 text-[#00277a]">CONTACT MANAGEMENT</h1>
    <ContactForm setContacts={setContacts} contacts={contacts}/>
    </div>
    <div className="col-span-2">
<ContactList setContacts={setContacts} contacts={contacts}/>
    </div>
    </div>
  )
}

