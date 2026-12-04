"use server";

import { dbconnect } from "@/lib/db";
import contact from "@/lib/models/contact";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createContact(formData) {
  await dbconnect();

  const name = formData.get("name");
  const email = formData.get("email");
  const message = formData.get("message");

  await contact.create({
    name,
    email,
    message,
  });

  console.log("Data Saved!!!");
  
  redirect("/dashboard")
}

export async function  updateStatus(id) {
    await dbconnect()
    await contact.findByIdAndUpdate(id, {
        status: "resolved"
    })

    revalidatePath("/dashboard")
}
