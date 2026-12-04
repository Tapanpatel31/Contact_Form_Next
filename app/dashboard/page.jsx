import { StatusButton } from "@/components/status-button";
import { dbconnect } from "@/lib/db";
import contact from "@/lib/models/contact";
import React from "react";

const dashboard = async () => {
  await dbconnect();

  const contacts = await contact.find(); 

  return <div className="p-10">
    <h1 className="text-2xl mb-6">Contact Messages</h1>
    {
        contacts.map((contact)=>(
            <div key={contact._id} className="border p-4 mb-4">
                <h3>{contact.name}</h3>
                <p>{contact.email}</p>
                <p>{contact.message}</p> 

                {contact.status === "resolved" ? <p className="text-green-400">{contact.status}</p> : <StatusButton id={contact._id.toString()}/>}
            </div>
        ))
    }
    </div>;
};

export default dashboard;
