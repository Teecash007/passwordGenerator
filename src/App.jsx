import React, { useState } from "react";

const App = () => {
  const [length, setLength] = useState(12);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [password, setPassword] = useState("");

  const generatePassword = () => {
    let chars = "";
    if (includeUppercase) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includeLowercase) chars += "abcdefghijklmnopqrstuvwxyz";
    if (includeNumbers) chars += "0123456789";
    if (includeSymbols) chars += "!@#$%^&*()_+[]{}<>?";

    if (!chars) {
      setPassword(" Select at least one option.");
      return;
    }

    let generated = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * chars.length);
      generated += chars[randomIndex];
    }
    setPassword(generated);
  };

  const copyToClipboard = () => {
    if (password) {
      navigator.clipboard.writeText(password);
      alert("Password copied to clipboard!");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 p-6 bg-white rounded-2xl shadow-lg">
      <h2 className="w-full h-10 bg--700 text-2xl font-bold text-center text-green-600 mb-6">
        🔐 Password Generator
      </h2>

      <div className="flex items-center justify-between mb-4">
        <label className="font-medium">Password Length:</label>
        <input
          type="number"
          min="4"
          max="32"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="w-20 border rounded-md px-2 py-1"
        />
      </div>

      <div className="space-y-2 mb-6">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={includeUppercase}
            onChange={(e) => setIncludeUppercase(e.target.checked)}
            className="accent-green-600"
          />
          Uppercase
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={includeLowercase}
            onChange={(e) => setIncludeLowercase(e.target.checked)}
            className="accent-green-600"
          />
          Lowercase
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={includeNumbers}
            onChange={(e) => setIncludeNumbers(e.target.checked)}
            className="accent-green-600"
          />
          Numbers
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={includeSymbols}
            onChange={(e) => setIncludeSymbols(e.target.checked)}
            className="accent-green-600"
          />
          Symbols
        </label>
      </div>

      <button
        onClick={generatePassword}
        className="w-full bg-green-600 text-white py-2 cursor-pointer rounded-lg font-semibold hover:bg-green-700 transition"
      >
        Generate Password
      </button>

      {password && (
        <div className="mt-6 flex items-center border rounded-lg overflow-hidden">
          <input
            type="text"
            value={password}
            readOnly
            className="flex-1 px-3 py-2 outline-none"
          />
          <button
            onClick={copyToClipboard}
            className="bg-green-600 cursor-pointer text-white px-4 py-2 hover:bg-green-700 transition"
          >
            Copy
          </button>
        </div>
      )}
    </div>
  );
};

export default App;

