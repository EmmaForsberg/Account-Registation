import "../Form.css"; // importera css

type InputFieldProps = {
  label: string;
  type: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isValid?: boolean; // för validering (optional)
  validationMessage?: string;
};

export const InputField = ({
  label,
  type,
  value,
  onChange,
  isValid,
  validationMessage,
}: InputFieldProps) => {
  // välj klass baserat på validering
  const inputClass =
    isValid === undefined
      ? "input-field"
      : isValid
      ? "input-field valid"
      : "input-field invalid";

  return (
    <div className="form-group">
      <label className="form-label">{label}</label>
      <input
        className={inputClass}
        type={type}
        value={value}
        onChange={onChange}
      />
      {isValid === false && (
        <p className="error-text">{validationMessage}</p>
      )}
    </div>
  );
};
