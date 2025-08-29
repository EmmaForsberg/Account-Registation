import { InputField } from "./InputField";
import "../Form.css";

type FormProps = {
  form: {
    namn: string;
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
  };
  onChange: (field: string, value: string) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  isPasswordLongEnough: boolean;
  doPasswordsMatch: boolean;
  isFormValid: boolean;
};

export const Form = ({
  form,
  onChange,
  onSubmit,
  isPasswordLongEnough,
  doPasswordsMatch,
  isFormValid,
}: FormProps) => {
  return (
    <form className="form-container" onSubmit={onSubmit}>
      <h2 className="form-title">Registrering</h2>

      <InputField
        label="Namn"
        type="text"
        value={form.namn}
        onChange={(e) => onChange("namn", e.target.value)}
      />
      <InputField
        label="Användarnamn"
        type="text"
        value={form.username}
        onChange={(e) => onChange("username", e.target.value)}
      />
      <InputField
        label="E-post"
        type="email"
        value={form.email}
        onChange={(e) => onChange("email", e.target.value)}
      />
      <InputField
        label="Lösenord"
        type="password"
        value={form.password}
        onChange={(e) => onChange("password", e.target.value)}
        isValid={isPasswordLongEnough}
        validationMessage="Minst 8 tecken"
      />
      <InputField
        label="Bekräfta lösenord"
        type="password"
        value={form.confirmPassword}
        onChange={(e) => onChange("confirmPassword", e.target.value)}
        isValid={doPasswordsMatch}
        validationMessage="Lösenorden måste matcha"
      />

      <button className="submit-btn" type="submit" disabled={!isFormValid}>
        Registrera
      </button>
    </form>
  );
};
