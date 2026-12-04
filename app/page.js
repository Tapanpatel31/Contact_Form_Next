import { createContact } from "@/actions/contact";
import ContactForm from "@/components/contactForm";


export default async function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-2xl font-bold mb-6">
        Contact US
      </h1>
      <ContactForm action={createContact} />
    </div>
  );
}
