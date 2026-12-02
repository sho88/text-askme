import { useEffect, useRef, useState, ChangeEvent, KeyboardEvent } from "react";

interface InputFieldProps {
  whenInput?: (value: string) => void;
}

export default function InputField({ whenInput = () => {} }: InputFieldProps) {
  const [value, setValue] = useState<string>("");
  const textAreaReference = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (textAreaReference.current) {
      textAreaReference.current.style.height = "auto";
      textAreaReference.current.style.height =
        textAreaReference.current.scrollHeight + "px";
    }
  }, [value]);

  function handleChange(e: ChangeEvent<HTMLTextAreaElement> | KeyboardEvent<HTMLTextAreaElement>) {
    const newValue = (e.target as HTMLTextAreaElement).value;
    setValue(newValue);
    whenInput(newValue);
  }

  return (
    <div className="cover1">
      <div className="cover2">
        <textarea
          className="textarea1"
          placeholder="Search by name or message..."
          value={value}
          onChange={handleChange}
          onKeyUp={handleChange}
          rows={1}
          ref={textAreaReference}
        ></textarea>
      </div>
    </div>
  );
}