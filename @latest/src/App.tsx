import { useState } from "react";
import "./App.css";
import { Form } from "./components/Form";

function App() {
  const [form, setForm] = useState({
    namn: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // 🔹 Formulär-hanterare
  const handleChange = (field: string, value: string) => {
    setForm({ ...form, [field]: value });
  };

  // 🔹 Valideringar
  const isPasswordLongEnough = form.password.length >= 8;
  const doPasswordsMatch = form.password === form.confirmPassword;
  const areAllFieldsFilled = Object.values(form).every(
    (val) => val.trim() !== ""
  );

  const isFormValid =
    isPasswordLongEnough && doPasswordsMatch && areAllFieldsFilled;

  // 🔹 Submit
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const registrationData = {
      name: form.namn,
      username: form.username,
      email: form.email,
      password: form.password,
    };

    console.log(registrationData);
  };

  return (
    <Form
      form={form}
      onChange={handleChange}
      onSubmit={handleSubmit}
      isPasswordLongEnough={isPasswordLongEnough}
      doPasswordsMatch={doPasswordsMatch}
      isFormValid={isFormValid}
    />
  );
}

export default App;
