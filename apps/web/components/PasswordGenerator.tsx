"use client";

import React, { useEffect, useState } from "react";
import { Copy, RefreshCw, RotateCcw } from "lucide-react";

const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-=[]{}|;:'\",.<>/?`~";

/** Random whole number from 0 to max - 1. Values that would favour some characters are drawn again. */
function secureRandomInt(max: number) {
  const limit = Math.floor(2 ** 32 / max) * max;
  const array = new Uint32Array(1);
  do window.crypto.getRandomValues(array);
  while (array[0] >= limit);
  return array[0] % max;
}

function generatePassword(
  length: number,
  useUpper: boolean,
  useLower: boolean,
  useNumbers: boolean,
  useSymbols: boolean
) {
  const sets: string[] = [];
  if (useUpper) sets.push(UPPER);
  if (useLower) sets.push(LOWER);
  if (useNumbers) sets.push(NUMBERS);
  if (useSymbols) sets.push(SYMBOLS);
  if (sets.length === 0) return "";

  // Build pool
  const pool = sets.join("");

  // Ensure at least one char from each selected set (if length allows)
  const passwordChars: string[] = [];
  for (const set of sets) {
    passwordChars.push(set[secureRandomInt(set.length)]);
  }

  // Fill remaining chars
  for (let i = passwordChars.length; i < length; i++) {
    passwordChars.push(pool[secureRandomInt(pool.length)]);
  }

  // Shuffle (Fisher-Yates)
  for (let i = passwordChars.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);
    const tmp = passwordChars[i];
    passwordChars[i] = passwordChars[j];
    passwordChars[j] = tmp;
  }

  return passwordChars.join("");
}

function getStrength(length: number, poolSize: number) {
  if (poolSize === 0) return { score: 0, label: "No options", entropy: 0 };
  const entropy = length * Math.log2(poolSize);
  let label = "Very Weak";
  if (entropy >= 128) label = "Very Strong";
  else if (entropy >= 61) label = "Strong";
  else if (entropy >= 36) label = "Okay";
  else if (entropy >= 28) label = "Weak";
  else label = "Very Weak";
  const score = Math.min(1, entropy / 128);
  return { score, label, entropy };
}

export default function PasswordGenerator(): JSX.Element {
  const [length, setLength] = useState<number>(16);
  const [useUpper, setUseUpper] = useState<boolean>(true);
  const [useLower, setUseLower] = useState<boolean>(true);
  const [useNumbers, setUseNumbers] = useState<boolean>(true);
  const [useSymbols, setUseSymbols] = useState<boolean>(true);
  const [password, setPassword] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    const pw = generatePassword(length, useUpper, useLower, useNumbers, useSymbols);
    setPassword(pw);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [length, useUpper, useLower, useNumbers, useSymbols]);

  const poolSize =
    (useUpper ? UPPER.length : 0) +
    (useLower ? LOWER.length : 0) +
    (useNumbers ? NUMBERS.length : 0) +
    (useSymbols ? SYMBOLS.length : 0);
  const strength = getStrength(length, poolSize);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      // fallback
      try {
        const el = document.createElement("textarea");
        el.value = password;
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // ignore
      }
    }
  };

  return (
    <div className="space-y-5">
      {/* Password Display */}
      <div>
        <label className="tool-label">
          Your password
          <div className="flex items-center gap-2 mt-2">
            <input
              aria-label="Generated password"
              className="tool-input flex-1 font-mono text-base"
              value={password}
              readOnly
            />
            <button
          type="button"
              onClick={handleCopy}
              className="btn-primary mt-[0.45rem]"
              title="Copy to clipboard"
            >
              <Copy className="h-4 w-4" />
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
        </label>
      </div>

      {/* Length Slider */}
      <div>
        <label className="tool-label">
          Length: <strong>{length}</strong>
          <input
            type="range"
            min={4}
            max={64}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="tool-range mt-2"
          />
          <div className="flex justify-between text-xs text-slate-600 mt-1">
            <span>Min: 4</span>
            <span>Max: 64</span>
          </div>
        </label>
      </div>

      {/* Character Options */}
      <div>
        <p className="text-sm font-semibold text-slate-700 mb-2">Characters</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { id: "upper", label: "Uppercase", checked: useUpper, setter: setUseUpper },
            { id: "lower", label: "Lowercase", checked: useLower, setter: setUseLower },
            { id: "numbers", label: "Numbers", checked: useNumbers, setter: setUseNumbers },
            { id: "symbols", label: "Symbols", checked: useSymbols, setter: setUseSymbols }
          ].map(({ id, label, checked, setter }) => (
            <label key={id} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={checked}
                onChange={(e) => setter(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 accent-primary"
              />
              <span className="text-sm text-slate-700">{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Strength Indicator */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <p className="text-sm font-semibold text-slate-700">Strength</p>
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              strength.score > 0.75
                ? "bg-green-100 text-green-700"
                : strength.score > 0.5
                ? "bg-blue-100 text-blue-700"
                : strength.score > 0.25
                ? "bg-yellow-100 text-yellow-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {strength.label}
          </span>
        </div>
        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${
              strength.score > 0.75
                ? "bg-green-600"
                : strength.score > 0.5
                ? "bg-blue-600"
                : strength.score > 0.25
                ? "bg-yellow-600"
                : "bg-red-600"
            }`}
            style={{ width: `${Math.round(strength.score * 100)}%` }}
          />
        </div>
        <p className="text-xs text-slate-600 mt-1">{Math.round(strength.entropy)} bits of entropy</p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-2 pt-2">
        <button
          type="button"
          onClick={() => setPassword(generatePassword(length, useUpper, useLower, useNumbers, useSymbols))}
          className="btn-primary"
        >
          <RefreshCw className="h-4 w-4" />
          New password
        </button>
        <button
          type="button"
          onClick={() => {
            setUseUpper(true);
            setUseLower(true);
            setUseNumbers(true);
            setUseSymbols(true);
            setLength(16);
            setPassword(generatePassword(16, true, true, true, true));
          }}
          className="btn-secondary"
        >
          <RotateCcw className="h-4 w-4" />
          Reset
        </button>
      </div>

      {poolSize === 0 && (
        <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          Select at least one character type.
        </p>
      )}
    </div>
  );
}
